import { useEffect, useState } from "react";
import type { PokemonDetail } from "../types/pokemon";

function Pokedex() {
  const [pokemons, setPokemons] = useState<PokemonDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        setLoading(true);
        setError("");

        // 1. Traer lista básica
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();

        // 2. Traer detalle de cada Pokémon
        const promises = data.results.map((pokemon: { url: string }) =>
          fetch(pokemon.url).then((res) => res.json())
        );

        const results: PokemonDetail[] = await Promise.all(promises);

        setPokemons(results);
      } catch (err) {
        setError("Error al cargar los Pokémon");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <div>
      <h1>Pokédex</h1>

      {loading && <p>Cargando...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && (
        <div>
          <p>Pokémon cargados: {pokemons.length}</p>
        </div>
      )}
    </div>
  );
}

export default Pokedex;