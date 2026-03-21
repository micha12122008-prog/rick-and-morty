import UiCard from "@/components/UiCard";
import type { ILocation } from "@/types/location.type";

const LocationCard = ({ location }: { location: ILocation }) => {
    return (
        <UiCard>
            <div className="flex flex-col gap-2">

                <h2 className="text-xl font-bold text-white">
                    {location.name}
                </h2>

                <p className="text-blue-400 font-semibold">
                    {location.type}
                </p>

                <p className="text-gray-300 text-sm">
                    Dimension:{" "}
                    <span className="text-white font-bold">
                        {location.dimension}
                    </span>
                </p>

                <p className="text-gray-400 text-sm">
                    Residents:{" "}
                    <span className="text-white font-bold">
                        {location.residents.length}
                    </span>
                </p>
            </div>
        </UiCard>
    );
};

export default LocationCard;
