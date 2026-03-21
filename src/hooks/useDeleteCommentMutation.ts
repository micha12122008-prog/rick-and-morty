import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

const API_BASE_URL = "http://63.181.203.37/api/comments";

export const useDeleteCommentMutation = (characterId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["delete-comment", characterId],
        mutationFn: async (commentId: number) => {
            const res = await axios.delete(`${API_BASE_URL}/${commentId}`);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["comments", characterId] });
        }
    });
};