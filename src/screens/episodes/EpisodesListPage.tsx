import { useSearchParams } from "react-router-dom";
import { useEpisodesQuery } from "@/hooks/useEpisodesQuery";
import EpisodeCard from "@/components/EpisodeCard";
import Pagination from "@/components/Pagination";

const EpisodesListPage = () => {
    const [params] = useSearchParams();
    const page = Number(params.get("page") || 1);

    const { data, isLoading, error } = useEpisodesQuery(page);

    if (isLoading || !data)
        return <p className="text-center text-white mt-10">Loading...</p>;

    if (error)
        return <p className="text-center text-red-400">Error loading episodes</p>;

    return (
        <div className="relative min-h-screen bg-slate-950 text-white px-6 py-10">
            <h1 className="text-5xl font-extrabold text-center mb-10 drop-shadow-[0_0_15px_#3b82f6]">
                Episodes
            </h1>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                {data.results.map((ep) => (
                    <EpisodeCard key={ep.id} episode={ep} />
                ))}
            </div>

            <Pagination
                prev={data.info.prev}
                next={data.info.next}
                basePath="/episodes"
                currentPage={page}
                totalPages={data.info.pages}
            />

        </div>
    );
};

export default EpisodesListPage;
