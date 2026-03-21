import {useMutation, useQueryClient} from "@tanstack/react-query";
import {instance} from "@/services/api/axios.instance.ts"; // шлях до твого файлу з axios instance

export const useUpdateCommentMutation = (characterId: number) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, content }: { id: number; content: string }) => {
            const res = await instance.put(`/api/comments/${id}`, { content });
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["comments", characterId] });
        }
    });
};