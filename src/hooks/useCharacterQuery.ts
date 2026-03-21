import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useCharacterQuery = (id: string | undefined) => {
    return useQuery({
        queryKey: ["character", id],
        enabled: !!id,
        queryFn: async () => {
            const res = await axios.get(
                `https://rickandmortyapi.com/api/character/${id}`
            );
            return res.data;
        },
    });
};
