import { useQuery } from "@tanstack/react-query";

const API_URL = "http://63.181.203.37/api/comments";

export const useComments = (characterId: number) => {
    return useQuery({
        queryKey: ["comments", characterId],
        queryFn: async () => {
            const response = await fetch(`${API_URL}/${characterId}`);

            if (!response.ok) {
                throw new Error("Помилка при завантаженні коментарів");
            }

            return response.json();
        }
    });
};