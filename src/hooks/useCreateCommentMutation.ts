import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type { Comment } from "@/types/comment.type";

export const useCreateCommentMutation = () => {
    return useMutation({
        mutationKey: ["create-comment"],
        mutationFn: async (data: Comment) => {
            const res = await axios.post(
                "https://jsonplaceholder.typicode.com/comments",
                data
            );
            return res.data;
        },
    });
};
