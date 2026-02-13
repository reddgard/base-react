import axios from "axios";

const pokemonApi = axios.create({
  baseURL: import.meta.env.VITE_POKEMON_API,
});

export { pokemonApi };
