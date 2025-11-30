import { useQuery } from "@tanstack/react-query";
import type { ILocationsResponse } from "@/types/locationsApiResponse.type";

export const useLocationsQuery = (page: number) => {
    return useQuery<ILocationsResponse>({
        queryKey: ["locations", page],
        queryFn: async () => {
            const res = await fetch(
                `https://rickandmortyapi.com/api/location?page=${page}`
            );
            if (!res.ok) throw new Error("Failed to fetch locations");
            return res.json();
        },
    });
};
