import { useSearchParams } from "react-router-dom";
import { useLocationsQuery } from "@/hooks/useLocationsQuery";
import LocationCard from "@/components/LocationCard";
import Pagination from "@/components/Pagination";
import type { ILocation } from "@/types/location.type";

const LocationsListPage = () => {
    const [params] = useSearchParams();
    const page = Number(params.get("page") || 1);

    const { data, isLoading, error } = useLocationsQuery(page);

    if (isLoading) {
        return <p className="text-center text-white mt-10">Loading...</p>;
    }

    if (error || !data) {
        return <p className="text-center text-red-400">Error loading locations</p>;
    }

    return (
        <div className="relative min-h-screen bg-slate-950 text-white px-6 py-10">
            <h1 className="text-5xl font-extrabold text-center mb-10 drop-shadow-[0_0_15px_#facc15]">
                Locations
            </h1>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8">
                {data.results.map((loc: ILocation) => (
                    <LocationCard key={loc.id} location={loc} />
                ))}
            </div>

            <Pagination
                prev={data.info.prev}
                next={data.info.next}
                basePath="/locations"
                currentPage={page}
                totalPages={data.info.pages}
            />

        </div>
    );
};

export default LocationsListPage;
