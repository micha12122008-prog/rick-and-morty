import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { supabase } from "@/lib/supabase";

const schema = z.object({
    author: z.string().min(2),
    text: z.string().min(3),
});

type CommentFormData = z.infer<typeof schema>;

const CommentForm = ({ characterId }: { characterId: number }) => {
    const { register, handleSubmit, reset, formState: { errors } } =
        useForm<CommentFormData>({ resolver: zodResolver(schema) });

    const onSubmit = async (values: CommentFormData) => {
        await supabase.from("comments").insert({
            character_id: characterId,
            author: values.author,
            text: values.text,
        });

        reset();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-8">
            <input
                {...register("author")}
                placeholder="Your name"
                className="w-full p-3 rounded bg-slate-800"
            />
            {errors.author && <p className="text-red-400">{errors.author.message}</p>}

            <textarea
                {...register("text")}
                placeholder="Write a comment..."
                className="w-full p-3 rounded bg-slate-800 h-32"
            />
            {errors.text && <p className="text-red-400">{errors.text.message}</p>}

            <button
                type="submit"
                className="px-6 py-2 bg-green-600 hover:bg-green-500 rounded-lg"
            >
                Submit
            </button>
        </form>
    );
};

export default CommentForm;
