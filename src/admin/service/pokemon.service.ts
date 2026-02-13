import { pokemonApi } from "@/api/pokemonApi";

export const getPokemon = async (
  limit: number = 9,
  page: number = 1,
): Promise<PokemonResponse> => {
  const offset = (page - 1) * limit;

  const { data } = await pokemonApi.get<PokemonResponse>("/pokemon", {
    params: { limit, offset },
  });
  return data;
};

export interface PokemonResponse {
  count: number;
  next: string;
  previous: null;
  results: Pokemon[];
}

export interface Pokemon {
  name: string;
  url: string;
}
