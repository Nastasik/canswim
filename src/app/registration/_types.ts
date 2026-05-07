export type DistanceEntry = {
  id: string;
  distance: string;
  entryTime: string;
};

export type StudentEntry = {
  id: string;
  fullName: string;
  birthDate: string;
  rank: string;
  distances: DistanceEntry[];
};

export type ConsentState = {
  regulation: boolean;
  policy: boolean;
  personalData: boolean;
};

export type RepresentativeEntry = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  school: string;
};

export type TabKey = `representative:${string}` | `student:${string}`;
