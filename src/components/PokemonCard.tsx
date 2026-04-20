import type { PokemonListItem } from "../types/pokemon";

interface Props {
  pokemon: PokemonListItem;
  onClick: (name: string) => void;
}

const PokemonCard = ({ pokemon, onClick }: Props) => {
  return (
    <div
      onClick={() => onClick(pokemon.name)}
      className="
        bg-gray-800
        border border-gray-700
        rounded-2xl
        p-4
        shadow-md
        hover:shadow-xl
        hover:scale-105
        transition
        cursor-pointer
        text-center
      "
    >
      <h2 className="capitalize text-lg font-semibold">{pokemon.name}</h2>
    </div>
  );
};

export default PokemonCard;