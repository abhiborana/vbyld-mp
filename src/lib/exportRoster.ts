import type { District } from "@/types/district";

export type RosterExportRow = {
  district: string;
  team: string;
  member: string;
  phone: string;
  final: string;
};

export const ROSTER_EXPORT_HEADERS = [
  "District",
  "Team",
  "Member",
  "Phone",
  "Final",
] as const;

const teamSortKey = (teamKey: string, teamName: string) => {
  const fromKey = teamKey.match(/(\d+)/)?.[1];
  if (fromKey) return Number(fromKey);
  const fromName = teamName.match(/(\d+)/)?.[1];
  if (fromName) return Number(fromName);
  return Number.MAX_SAFE_INTEGER;
};

export const buildRosterExportRows = (
  districts: District[],
): RosterExportRow[] => {
  const sortedDistricts = [...districts].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: "base" }),
  );

  const rows: RosterExportRow[] = [];
  for (const district of sortedDistricts) {
    const teams = [...district.teams].sort((a, b) => {
      const byNumber =
        teamSortKey(a.teamKey, a.name) - teamSortKey(b.teamKey, b.name);
      if (byNumber !== 0) return byNumber;
      return a.name.localeCompare(b.name, undefined, { sensitivity: "base" });
    });

    for (const team of teams) {
      for (const member of team.members) {
        rows.push({
          district: district.name,
          team: team.name,
          member: member.name,
          phone: member.phoneMasked || "",
          final: team.isFinal ? "Yes" : "No",
        });
      }
    }
  }
  return rows;
};

const escapeCsvCell = (value: string) => {
  if (/[",\n\r]/.test(value)) return `"${value.replaceAll('"', '""')}"`;
  return value;
};

export const rosterRowsToCsv = (rows: RosterExportRow[]) => {
  const lines = [
    ROSTER_EXPORT_HEADERS.join(","),
    ...rows.map((row) =>
      [
        escapeCsvCell(row.district),
        escapeCsvCell(row.team),
        escapeCsvCell(row.member),
        escapeCsvCell(row.phone),
        escapeCsvCell(row.final),
      ].join(","),
    ),
  ];
  return `${lines.join("\n")}\n`;
};

export const rosterRowsToSheetMatrix = (rows: RosterExportRow[]) => [
  [...ROSTER_EXPORT_HEADERS],
  ...rows.map((row) => [
    row.district,
    row.team,
    row.member,
    row.phone,
    row.final,
  ]),
];

export const downloadTextFile = (
  filename: string,
  contents: string,
  mime: string,
) => {
  const blob = new Blob([contents], { type: mime });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};

export const downloadBlobFile = (filename: string, blob: Blob) => {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
};
