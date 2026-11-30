import type { District } from "@/types/district";

type MemberRow = {
  id: string;
  name: string;
  phone_masked: string | null;
  sort_order?: number | null;
};

type TeamRow = {
  id: string;
  team_key: string;
  name: string;
  is_final?: boolean | null;
  sort_order?: number | null;
  members?: MemberRow[] | null;
};

type DistrictRow = {
  id: string;
  name: string;
  key: string;
  sort_order?: number | null;
  teams?: TeamRow[] | null;
};

const mapRosterRows = (rows: DistrictRow[]): District[] =>
  [...rows]
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((district) => ({
      id: district.id,
      name: district.name,
      key: district.key,
      teams: [...(district.teams ?? [])]
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((team) => ({
          id: team.id,
          teamKey: team.team_key,
          name: team.name,
          isFinal: Boolean(team.is_final),
          members: [...(team.members ?? [])]
            .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
            .map((member) => ({
              id: member.id,
              name: member.name,
              phoneMasked: member.phone_masked ?? "",
            })),
        })),
    }));

export default mapRosterRows;
