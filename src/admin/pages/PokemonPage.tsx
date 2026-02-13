import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { usePokemon } from "../hook/usePokemon";
import { Podcast } from "lucide-react";
import { CustomPagination } from "@/components/Custom/CustomPagination";
import { useSearchParams } from "react-router";
import { LoadingPage } from "@/components/Custom/LoadingPage";

export const PokemonPage = () => {
  const [searchParams] = useSearchParams();
  const currentPage = searchParams.get("page") || "1";
  const limit = searchParams.get("limit") || "9";

  const { data: pokemons, isLoading } = usePokemon(+limit, +currentPage);

  if (isLoading) return <LoadingPage />;
  if (!pokemons) return <h1>No se encontraron datos</h1>;
  const totalPages = pokemons.count / +limit;
  return (
    <>
      <CustomPagination totalPages={totalPages} />
      <div className="grid gap-2 grid-cols-2 p-5">
        {pokemons.results.map((pokemon) => (
          <Card
            className="overflow-hidden rounded-3xl border hover:border-primary/50 transition-all duration-300"
            key={pokemon.name}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted">
                  <Podcast />
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-2">
              <CardTitle className="text-lg">{pokemon.name}</CardTitle>
              <CardDescription>{pokemon.url}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};
