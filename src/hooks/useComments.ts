import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabase";

export const useComments = (characterId: number) => {
    return useQuery({
        queryKey: ["comments", characterId],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("comments")
                .select("*")
                .eq("character_id", characterId)
                .order("created_at", { ascending: false });

            if (error) throw error;
            return data;
        }
    });
};
