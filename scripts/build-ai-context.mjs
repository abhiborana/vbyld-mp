import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "src/data/ai-context");
fs.mkdirSync(outDir, { recursive: true });

const extractDocx = (file) => {
  const tmp = "/tmp/vbyld-docx-build";
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  execSync(`unzip -o -q "${file}" -d "${tmp}"`);
  const xml = fs.readFileSync(path.join(tmp, "word/document.xml"), "utf8");
  return xml
    .replace(/<\/w:p>/g, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

const extractPptx = (file) => {
  const tmp = "/tmp/vbyld-pptx-build";
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.mkdirSync(tmp, { recursive: true });
  execSync(`unzip -o -q "${file}" -d "${tmp}"`);
  const slidesDir = path.join(tmp, "ppt/slides");
  const slides = fs
    .readdirSync(slidesDir)
    .filter((f) => /^slide\d+\.xml$/.test(f))
    .sort(
      (a, b) =>
        Number.parseInt(a.match(/\d+/)[0], 10) -
        Number.parseInt(b.match(/\d+/)[0], 10),
    );

  return slides
    .map((slide, index) => {
      const xml = fs.readFileSync(path.join(slidesDir, slide), "utf8");
      const texts = [...xml.matchAll(/<a:t(?:\s[^>]*)?>([^<]*)<\/a:t>/g)]
        .map((match) =>
          match[1]
            .replace(/&amp;/g, "&")
            .replace(/&lt;/g, "<")
            .replace(/&gt;/g, ">")
            .replace(/&#(\d+);/g, (_, n) =>
              String.fromCharCode(Number.parseInt(n, 10)),
            )
            .trim(),
        )
        .filter(Boolean);
      const deduped = [];
      for (const text of texts) {
        if (deduped[deduped.length - 1] !== text) deduped.push(text);
      }
      const body = deduped.join("\n").trim();
      return body ? `Slide ${index + 1}:\n${body}` : "";
    })
    .filter(Boolean)
    .join("\n\n");
};

const sop = extractDocx(path.join(root, "public/sop-state-vbyld.docx"));
const ppt = extractPptx(
  path.join(root, "public/ppt-template-state-championship-vbyld.pptx"),
);

fs.writeFileSync(path.join(outDir, "sop-state-vbyld.txt"), `${sop}\n`);
fs.writeFileSync(
  path.join(outDir, "ppt-template-state-championship.txt"),
  `${ppt}\n`,
);

console.log(
  `Wrote SOP (${sop.length} chars) and PPT notes (${ppt.length} chars) to src/data/ai-context/`,
);
console.log(
  "Keep info-ai-faq.txt and all-info-sop.txt in sync when the JPEG posters change.",
);
