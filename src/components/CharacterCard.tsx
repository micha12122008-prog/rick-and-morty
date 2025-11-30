import { Link } from "react-router-dom";
import UiCard from "@/components/UiCard";
import type { ICharacter } from "@/types/character.type";

const CharacterCard = ({ character }: { character: ICharacter }) => {
    return (
        <Link to={`/characters/${character.id}`}>
            <UiCard>
                <img
                    src={character.image}
                    alt={character.name}
                    className="rounded-xl mb-4 w-full shadow-lg hover:shadow-green-500/30 transition"
                />

                <h2 className="text-2xl font-bold text-white">{character.name}</h2>

                <p className="text-gray-300 mt-1">
                    {character.status} • {character.species}
                </p>
            </UiCard>
        </Link>
    );
};

export default CharacterCard;
