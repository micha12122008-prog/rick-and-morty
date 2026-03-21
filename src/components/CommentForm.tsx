import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

const schema = z.object({
    author: z.string().min(2, "Ім'я занадто коротке"),
    text: z.string().min(3, "Напишіть хоча б кілька слів"),
});

type CommentFormData = z.infer<typeof schema>;

const CommentForm = ({ characterId }: { characterId: number }) => {
    const queryClient = useQueryClient();

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
        useForm<CommentFormData>({
            resolver: zodResolver(schema),
            mode: "onSubmit"
        });

    const onSubmit = async (values: CommentFormData) => {
        try {
            // Просто відправляємо запит без жодних лоадерів
            await axios.post("http://63.181.203.37/api/comments", {
                characterId: Number(characterId),
                content: values.text,
                author: values.author
            });

            reset();

            queryClient.invalidateQueries({ queryKey: ["comments", characterId] });

        } catch (error) {
            // Помилку лишаємо тільки в консолі для розробника
            console.error("Silent failed:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-8 bg-slate-900/40 p-6 rounded-2xl border border-slate-800 shadow-xl">
            <div>
                <input
                    {...register("author")}
                    placeholder="Your Name"
                    className={`w-full p-3 rounded-xl bg-slate-800 text-white border transition-colors outline-none ${
                        errors.author ? "border-red-500/50" : "border-slate-700 focus:border-green-500/50"
                    }`}
                />
            </div>

            <div>
                <textarea
                    {...register("text")}
                    placeholder="Write a comment..."
                    className={`w-full p-3 rounded-xl bg-slate-800 text-white border transition-colors outline-none h-32 resize-none ${
                        errors.text ? "border-red-500/50" : "border-slate-700 focus:border-green-500/50"
                    }`}
                />
            </div>

            <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-green-600 hover:bg-green-500 text-white rounded-xl font-bold transition-all active:scale-[0.98] disabled:opacity-50"
            >
                {isSubmitting ? "..." : "Submit Comment"}
            </button>
        </form>
    );
};

export default CommentForm;