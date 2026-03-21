import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { Comment } from "@/types/comment.type";

const API_BASE_URL = "http://63.181.203.37/api/comments";

export const useCreateCommentMutation = (characterId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["create-comment", characterId],
        mutationFn: async (data: Partial<Comment>) => {
            const res = await axios.post(API_BASE_URL, data);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["comments", characterId] });
        }
    });
};