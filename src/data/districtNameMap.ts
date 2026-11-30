/** Maps GeoJSON / alternate spellings to roster district ids. */
export const geoIdToRosterId: Record<string, string> = {
  "east-nimar": "khandwa",
  "west-nimar": "khargone",
  hoshangabad: "narmadapuram",
  anuppur: "anuppur",
};

export const rosterIdsWithoutGeo = [
  "agar-malwa",
  "maihar",
  "mauganj",
  "pandhurna",
  "singrauli",
] as const;
