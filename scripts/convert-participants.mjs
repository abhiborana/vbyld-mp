import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const XLSX = require("xlsx");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const DISPLAY_NAMES = {
  AGARMALWA: "Agar Malwa",
  ANNUPPUR: "Anuppur",
  ASHOKNAGAR: "Ashoknagar",
  BALAGHAT: "Balaghat",
  BARWANI: "Barwani",
  BETUL: "Betul",
  BHIND: "Bhind",
  BHOPAL: "Bhopal",
  BURHANPUR: "Burhanpur",
  CHHATARPUR: "Chhatarpur",
  CHHINDWARA: "Chhindwara",
  DAMOH: "Damoh",
  DATIA: "Datia",
  DEWAS: "Dewas",
  DHAR: "Dhar",
  DINDORI: "Dindori",
  GUNA: "Guna",
  GWALIOR: "Gwalior",
  HARDA: "Harda",
  JHABUA: "Jhabua",
  KATNI: "Katni",
  KHANDWA: "Khandwa",
  KHARGONE: "Khargone",
  MAIHAR: "Maihar",
  MANDLA: "Mandla",
  MANDSAUR: "Mandsaur",
  MAUGANJ: "Mauganj",
  MORENA: "Morena",
  NARMADAPURAM: "Narmadapuram",
  NARSINGHPUR: "Narsinghpur",
  NEEMUCH: "Neemuch",
  PANDHURNA: "Pandhurna",
  PANNA: "Panna",
  RAISEN: "Raisen",
  RAJGARH: "Rajgarh",
  RATLAM: "Ratlam",
  REWA: "Rewa",
  SAGAR: "Sagar",
  SATNA: "Satna",
  SEHORE: "Sehore",
  SEONI: "Seoni",
  SHAHDOL: "Shahdol",
  SHAJAPUR: "Shajapur",
  SHEOPUR: "Sheopur",
  SHIVPURI: "Shivpuri",
  SIDHI: "Sidhi",
  SINGRAULI: "Singrauli",
  TIKAMGARH: "Tikamgarh",
  UJJAIN: "Ujjain",
  UMARIA: "Umaria",
  VIDISHA: "Vidisha",
};

const maskPhone = (value) => {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (!digits) return "";
  const last4 = digits.slice(-4);
  return `XXXXXX${last4}`;
};

const slugify = (value) =>
  String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const workbook = XLSX.readFile(
  path.join(root, "public/top-6-participants-district-mp.xlsx"),
);
const sheet = workbook.Sheets[workbook.SheetNames[0]];
const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });

let currentDistrictKey = null;
let currentTeamKey = null;
const districts = [];
const byKey = new Map();

for (let i = 2; i < rows.length; i += 1) {
  const row = rows[i];
  if (!row || row.every((cell) => String(cell).trim() === "")) continue;

  const districtRaw = String(row[1] ?? "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "");
  const teamRaw = String(row[2] ?? "").trim();
  const name = String(row[3] ?? "").trim();
  const contact = String(row[4] ?? "").trim();

  if (districtRaw) {
    currentDistrictKey = districtRaw;
    if (!byKey.has(currentDistrictKey)) {
      const display =
        DISPLAY_NAMES[currentDistrictKey] ??
        currentDistrictKey
          .replace(/([A-Z])/g, " $1")
          .trim()
          .replace(/\b\w/g, (c) => c.toUpperCase());
      const district = {
        id: slugify(display),
        name: display,
        key: currentDistrictKey,
        teams: [],
      };
      byKey.set(currentDistrictKey, district);
      districts.push(district);
    }
  }

  if (teamRaw) {
    currentTeamKey = teamRaw.replace(/\s+/g, "").toUpperCase();
    const district = byKey.get(currentDistrictKey);
    if (
      district &&
      !district.teams.find((t) => t.id === currentTeamKey.toLowerCase())
    ) {
      district.teams.push({
        id: currentTeamKey.toLowerCase(),
        name: currentTeamKey.replace("TEAM-", "Team "),
        members: [],
      });
    }
  }

  if (name && currentDistrictKey && currentTeamKey) {
    const district = byKey.get(currentDistrictKey);
    const team = district?.teams.find(
      (t) => t.id === currentTeamKey.toLowerCase(),
    );
    team?.members.push({
      name,
      phoneMasked: maskPhone(contact),
    });
  }
}

const outDir = path.join(root, "src/data");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "districtTeams.json"),
  `${JSON.stringify(districts, null, 2)}\n`,
);

console.log(
  `Wrote ${districts.length} districts to src/data/districtTeams.json`,
);
