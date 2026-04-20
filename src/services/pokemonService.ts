import type { PokemonListResponse, PokemonDetail } from "../types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemonList = async (): Promise<PokemonListResponse> => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=20`);
  if (!res.ok) throw new Error("Error al traer lista");
  return res.json();
};

export const getPokemonDetail = async ( nameOrId: string ): Promise<PokemonDetail> => {
  const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);
  if (!res.ok) throw new Error("Error al traer detalle");
  return res.json();
};