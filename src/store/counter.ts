import { create } from "zustand";

type CounterState = {
  count: number;
  inc: () => void;
  dec: () => void;
  reset: () => void;
};

export const useCounterStore = create<CounterState>((set: any) => ({
  count: 0,
  inc: () => set((s: any) => ({ count: s.count + 1 })),
  dec: () => set((s: any) => ({ count: s.count - 1 })),
  reset: () => set({ count: 0 }),
}));

