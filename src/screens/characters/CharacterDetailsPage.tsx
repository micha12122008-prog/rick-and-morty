import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCharacterQuery } from "@/hooks/useCharacterQuery";
import CommentForm from "@/components/CommentForm";
import { useComments } from "@/hooks/useComments";
import { useDeleteCommentMutation } from "@/hooks/useDeleteCommentMutation";
import { useUpdateCommentMutation } from "@/hooks/useUpdateCommentMutation"; // Переконайся, що цей хук створено

interface Comment {
    id: number;
    author: string;
    content: string;
    created_at: string;
}

const CharacterDetailsPage = () => {
    const { id } = useParams();
    const characterId = Number(id);

    // Дані персонажа та коментарів
    const { data: comments, isLoading: isCommentsLoading } = useComments(characterId);
    const { data, isLoading, error } = useCharacterQuery(id);

    // Мутації
    const { mutate: deleteComment, isPending: isDeleting } = useDeleteCommentMutation(characterId);
    const { mutate: updateComment } = useUpdateCommentMutation(characterId);

    // Стан для редагування
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState("");

    const handleStartEdit = (c: Comment) => {
        setEditingId(c.id);
        setEditText(c.content);
    };

    const handleSaveEdit = (commentId: number) => {
        if (!editText.trim()) return;
        updateComment({ id: commentId, content: editText });
        setEditingId(null);
        setEditText("");
    };

    if (isLoading)
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
                <div className="h-12 w-12 border-4 border-t-transparent border-green-400 rounded-full animate-spin" />
            </div>
        );

    if (error || !data)
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 text-red-300">
                ❌ Error loading character
            </div>
        );

    const statusColor =
        data.status === "Alive"
            ? "bg-green-500/20 text-green-300 border-green-500/50"
            : data.status === "Dead"
                ? "bg-red-500/20 text-red-300 border-red-500/50"
                : "bg-gray-500/20 text-gray-300 border-gray-500/50";

    return (
        <div className="min-h-screen bg-slate-950 text-white py-14 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent blur-3xl opacity-40 pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 relative z-10">
                <Link
                    to="/characters"
                    className="inline-block mb-8 px-5 py-2 rounded-xl bg-slate-800/60 border border-slate-700 text-gray-200 hover:bg-slate-700 hover:border-slate-500 transition-all duration-300 shadow-lg"
                >
                    ← Back
                </Link>

                <div className="flex flex-col md:flex-row gap-10 items-start">
                    <div className="relative">
                        <img
                            src={data.image}
                            alt={data.name}
                            className="w-72 h-72 rounded-3xl object-cover shadow-xl border border-slate-700"
                        />
                        <div className="absolute inset-0 rounded-3xl bg-green-500/20 blur-xl opacity-60 -z-10" />
                    </div>

                    <div className="flex-1">
                        <h1 className="text-5xl font-extrabold drop-shadow-[0_0_20px_#22c55e] mb-4">
                            {data.name}
                        </h1>

                        <span className={`inline-block px-4 py-1 rounded-full border text-sm font-semibold mb-6 ${statusColor}`}>
                            {data.status}
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 backdrop-blur-xl shadow-md">
                                <p className="text-gray-400 text-sm">Species</p>
                                <h2 className="text-xl font-bold">{data.species}</h2>
                            </div>
                            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 backdrop-blur-xl shadow-md">
                                <p className="text-gray-400 text-sm">Gender</p>
                                <h2 className="text-xl font-bold">{data.gender}</h2>
                            </div>
                            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 backdrop-blur-xl shadow-md">
                                <p className="text-gray-400 text-sm">Origin</p>
                                <h2 className="text-xl font-bold">{data.origin.name}</h2>
                            </div>
                            <div className="bg-slate-800/50 p-5 rounded-xl border border-slate-700 backdrop-blur-xl shadow-md">
                                <p className="text-gray-400 text-sm">Location</p>
                                <h2 className="text-xl font-bold">{data.location.name}</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <h2 className="text-3xl font-bold mt-12 mb-4">Comments</h2>

                <CommentForm characterId={characterId} />

                <div className="mt-8 space-y-4">
                    {isCommentsLoading && <p className="text-gray-400">Loading comments...</p>}

                    {comments && comments.length > 0 ? (
                        comments.map((c: Comment) => (
                            <div key={c.id} className="group relative bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50 backdrop-blur-sm transition-all hover:border-slate-500">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-green-400 font-bold">@{c.author || 'Anonymous'}</p>
                                        <p className="text-slate-500 text-[10px] uppercase tracking-wider">
                                            {new Date(c.created_at).toLocaleString()}
                                        </p>
                                    </div>

                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200">
                                        {/* Кнопка редагування */}
                                        <button
                                            onClick={() => handleStartEdit(c)}
                                            className="p-2 text-slate-500 hover:text-blue-400 transition-colors"
                                            title="Edit comment"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                                            </svg>
                                        </button>

                                        {/* Кнопка видалення */}
                                        <button
                                            onClick={() => {
                                                if (window.confirm("Видалити цей коментар?")) {
                                                    deleteComment(c.id);
                                                }
                                            }}
                                            disabled={isDeleting}
                                            className="p-2 text-slate-500 hover:text-red-500 transition-colors disabled:opacity-20"
                                            title="Delete comment"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                                <line x1="14" y1="11" x2="14" y2="17"></line>
                                            </svg>
                                        </button>
                                    </div>
                                </div>

                                {/* ЛОГІКА РЕДАГУВАННЯ ТЕКСТУ */}
                                {editingId === c.id ? (
                                    <div className="space-y-3">
                                        <textarea
                                            value={editText}
                                            onChange={(e) => setEditText(e.target.value)}
                                            className="w-full bg-slate-900/80 p-3 rounded-xl border border-green-500/50 text-white focus:outline-none focus:ring-1 focus:ring-green-500"
                                            rows={3}
                                            autoFocus
                                        />
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleSaveEdit(c.id)}
                                                className="text-xs font-bold bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg transition-colors"
                                            >
                                                Save
                                            </button>
                                            <button
                                                onClick={() => setEditingId(null)}
                                                className="text-xs font-bold bg-slate-700 hover:bg-slate-600 px-4 py-2 rounded-lg transition-colors"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <p className="text-gray-200 leading-relaxed">{c.content}</p>
                                )}
                            </div>
                        ))
                    ) : (
                        !isCommentsLoading && <p className="text-slate-500 italic">No comments yet. Be the first!</p>
                    )}
                </div>

                <div className="h-[1px] bg-slate-700 my-10 opacity-40" />

                <h2 className="text-3xl font-bold mb-4">Episodes</h2>
                <ul className="space-y-2 text-gray-300">
                    {data.episode.slice(0, 10).map((ep: string, idx: number) => (
                        <li key={ep} className="opacity-80 hover:opacity-100 transition">
                            Episode {idx + 1}: {ep.split('/').pop()}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CharacterDetailsPage;