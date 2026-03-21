import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useRickMortyStats = () => {
    return useQuery({
        queryKey: ["rm-stats"],
        queryFn: async () => {
            const base = "https://rickandmortyapi.com/api";

            const [characters, locations, episodes] = await Promise.all([
                axios.get(base + "/character"),
                axios.get(base + "/location"),
                axios.get(base + "/episode"),
            ]);

            return {
                characters: characters.data.info.count,
                locations: locations.data.info.count,
                episodes: episodes.data.info.count,
            };
        },
    });
};
