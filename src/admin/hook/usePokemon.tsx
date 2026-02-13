import { useQuery } from "@tanstack/react-query";
import { getPokemon } from "../service/pokemon.service";

export const usePokemon = (limit: number = 9, page: number = 1) => {
  return useQuery({
    queryKey: ["pokemon", { limit, page }],
    queryFn: () => getPokemon(limit, page),
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
};
