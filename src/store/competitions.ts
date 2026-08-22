import { create } from "zustand";

type CompetitionsState = {
  place: string;
  adress: string;
  date: string;
  minAge: string;
  maxAge: string;
  changePlace: (value: string) => void;
  changeAdress: (value: string) => void;
  changeDate: (value: string) => void;
  changeMinAge: (value: string) => void;
  changeMaxAge: (value: string) => void;
};

export const useCompetitionsStore = create<CompetitionsState>((set: any) => ({
  place: "",
  adress: "",
  date: "",
  minAge: "8",
  maxAge: "18",
  changePlace: (value) => set((state: any) => ({ ...state, place: value })),
  changeAdress: (value) => set((state: any) => ({ ...state, adress: value })),
  changeDate: (value) => set((state: any) => ({ ...state, date: value })),
  changeMinAge: (value) => set((state: any) => ({ ...state, minAge: value })),
  changeMaxAge: (value) => set((state: any) => ({ ...state, maxAge: value })),
}));
