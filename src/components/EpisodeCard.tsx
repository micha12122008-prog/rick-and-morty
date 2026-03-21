import UiCard from "@/components/UiCard";
import type { IEpisode } from "@/types/episode.type";

const EpisodeCard = ({ episode }: { episode: IEpisode }) => {
    return (
        <UiCard>
            <div className="flex flex-col gap-2">

                <h2 className="text-xl font-bold text-white">{episode.name}</h2>

                <p className="text-green-400 font-semibold">{episode.episode}</p>

                <p className="text-gray-400 text-sm">
                    Air date: {episode.air_date}
                </p>

                <p className="text-gray-300 text-sm">
                    Characters:{" "}
                    <span className="text-white font-bold">
                        {episode.characters.length}
                    </span>
                </p>

            </div>
        </UiCard>
    );
};

export default EpisodeCard;
