import { useParams, Link } from "react-router-dom";
import { useCharacterQuery } from "@/hooks/useCharacterQuery";
import CommentForm from "@/components/CommentForm";
import { useComments } from "@/hooks/useComments";

const CharacterDetailsPage = () => {
    const { id } = useParams();
    const { data: comments } = useComments(Number(id));
    const { data, isLoading, error } = useCharacterQuery(id);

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

                        <span
                            className={`inline-block px-4 py-1 rounded-full border text-sm font-semibold mb-6 ${statusColor}`}
                        >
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

                <CommentForm characterId={Number(id)} />

                <ul className="mt-6 space-y-3">
                    {comments?.map((c) => (
                        <li key={c.id} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
                            <p className="text-green-400 font-semibold">{c.author}</p>
                            <p className="text-gray-300">{c.text}</p>
                            <p className="text-gray-500 text-sm">{new Date(c.created_at).toLocaleString()}</p>
                        </li>
                    ))}
                </ul>

                <div className="h-[1px] bg-slate-700 my-10 opacity-40" />

                <h2 className="text-3xl font-bold mb-4">Episodes</h2>
                <ul className="space-y-2 text-gray-300">
                    {data.episode.map((ep: string, idx: number) => (
                        <li key={ep} className="opacity-80 hover:opacity-100 transition">
                            Episode {idx + 1}: {ep}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default CharacterDetailsPage;
