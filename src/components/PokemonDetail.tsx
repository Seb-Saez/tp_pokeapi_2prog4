import { useEffect, useState } from "react";
import { getPokemonDetail } from "../services/pokemonService";
import type { PokemonDetail } from "../types/pokemon";

interface Props {
  name: string;
  onBack: () => void;
}

const PokemonDetailView = ({ name, onBack }: Props) => {
  const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const data = await getPokemonDetail(name);
        setPokemon(data);
      } catch {
        setError("Error al cargar detalle");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [name]);

  if (loading) return <p>Cargando detalle...</p>;
  if (error) return <p>{error}</p>;
  if (!pokemon) return null;

  return (
    <div className="p-6 max-w-xl mx-auto">
  <button
    onClick={onBack}
    className="mb-6 text-sm text-gray-400 hover:text-white"
  >
    ← Volver
  </button>

  <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-lg text-center">
    <h1 className="text-3xl font-bold capitalize mb-4">
      {pokemon.name}
    </h1>

    {pokemon.sprites.front_default && (
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        className="mx-auto w-32 h-32"
      />
    )}

    <div className="mt-4 text-sm space-y-1">
      <p>Altura: {pokemon.height}</p>
      <p>Peso: {pokemon.weight}</p>
    </div>

    <div className="mt-4">
      <h3 className="font-semibold mb-2">Tipos</h3>
      <div className="flex justify-center gap-2">
        {pokemon.types.map((t) => (
          <span
            key={t.slot}
            className="px-3 py-1 bg-gray-700 rounded-full text-sm"
          >
            {t.type.name}
          </span>
        ))}
      </div>
    </div>
  </div>
</div>
  );
};

export default PokemonDetailView;