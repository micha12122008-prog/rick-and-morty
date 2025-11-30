import { useQuery } from "@tanstack/react-query";
import type { ICharactersResponse } from "@/types/characterApiResponse.type";

interface CharactersQueryProps {
    page: number;
    name: string;
    status: string;
    gender: string;
}

export const useCharactersQuery = ({ page, name, status, gender }: CharactersQueryProps) => {
    return useQuery<ICharactersResponse>({
        queryKey: ["characters", page, name, status, gender],
        queryFn: async () => {
            const url = new URL("https://rickandmortyapi.com/api/character");

            url.searchParams.set("page", String(page));
            if (name) url.searchParams.set("name", name);
            if (status) url.searchParams.set("status", status);
            if (gender) url.searchParams.set("gender", gender);

            const res = await fetch(url.toString());
            if (!res.ok) throw new Error("Failed to fetch characters");
            return res.json();
        },
    });
};
