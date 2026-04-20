import { useEffect, useState } from "react";
import { getPokemonList } from "../services/pokemonService";
import type { PokemonListItem } from "../types/pokemon";
import PokemonCard from "../components/PokemonCard";
import PokemonDetailView from "../components/PokemonDetail";

const Home = () => {
  const [pokemons, setPokemons] = useState<PokemonListItem[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchList = async () => {
      try {
        const data = await getPokemonList();
        setPokemons(data.results);
      } catch {
        setError("Error al cargar lista");
      } finally {
        setLoading(false);
      }
    };

    fetchList();
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  //  Vista detalle
  if (selected) {
    return (
      <PokemonDetailView
        name={selected}
        onBack={() => setSelected(null)}
      />
    );
  }

  //  Vista lista
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Pokédex</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {pokemons.map((p) => (
          <PokemonCard
            key={p.name}
            pokemon={p}
            onClick={setSelected}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;