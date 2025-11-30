import { useQuery } from "@tanstack/react-query";
import type { IEpisodesResponse } from "@/types/episodesApiResponse.type";

export const useEpisodesQuery = (page: number) => {
    return useQuery<IEpisodesResponse>({
        queryKey: ["episodes", page],
        queryFn: async () => {
            const res = await fetch(
                `https://rickandmortyapi.com/api/episode?page=${page}`
            );
            if (!res.ok) throw new Error("Failed to fetch episodes");
            return res.json();
        },
    });
};
