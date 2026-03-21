import { create } from "zustand";

export type Status = "alive" | "dead" | "unknown" | "";
export type Gender = "male" | "female" | "genderless" | "unknown" | "";

interface FiltersState {
    name: string;
    status: Status;
    gender: Gender;
    setName: (v: string) => void;
    setStatus: (v: Status) => void;
    setGender: (v: Gender) => void;
    reset: () => void;
}

export const useFiltersStore = create<FiltersState>((set) => ({
    name: "",
    status: "",
    gender: "",
    setName: (v) => set({ name: v }),
    setStatus: (v) => set({ status: v }),
    setGender: (v) => set({ gender: v }),
    reset: () => set({ name: "", status: "", gender: "" }),
}));
