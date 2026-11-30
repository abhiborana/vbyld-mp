export type Member = {
  id: string;
  name: string;
  phoneMasked: string;
};

export type Team = {
  id: string;
  teamKey: string;
  name: string;
  isFinal: boolean;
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
