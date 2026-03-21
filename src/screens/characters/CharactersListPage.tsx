import { useSearchParams } from "react-router-dom";
import { useCharactersQuery } from "@/hooks/useCharactersQuery";
import CharacterCard from "@/components/CharacterCard";
import Pagination from "@/components/Pagination";
import FiltersBar from "@/components/FiltersBar";
import { useFiltersStore } from "@/store/filters.store";

const CharactersListPage = () => {
    const [params] = useSearchParams();
    const page = Number(params.get("page") || 1);
    const { name, status, gender } = useFiltersStore();
    const { data, isLoading, error } = useCharactersQuery({page, name, status, gender});

    if (isLoading)
        return <p className="text-center text-white mt-10">Loading...</p>;

    if (error || !data)
        return <p className="text-center text-red-400">Error loading characters</p>;

    return (
        <div className="relative min-h-screen bg-slate-950 text-white px-6 py-10">

            <h1 className="text-5xl font-extrabold text-center mb-10 drop-shadow-[0_0_15px_#22c55e]">
                Characters
            </h1>

            <FiltersBar />

            <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                {data.results.map((char) => (
                    <CharacterCard key={char.id} character={char} />
                ))}
            </div>

            <Pagination
                prev={data.info.prev}
                next={data.info.next}
                basePath="/characters"
                currentPage={page}
                totalPages={data.info.pages}
            />
        </div>
    );
};

export default CharactersListPage;
