export type Member = {
  name: string;
  phoneMasked: string;
};

export type Team = {
  id: string;
  name: string;
  members: Member[];
};

export type District = {
  id: string;
  name: string;
  key: string;
  teams: Team[];
};

export type DistrictFeatureProperties = {
  id: string;
  name: string;
};
