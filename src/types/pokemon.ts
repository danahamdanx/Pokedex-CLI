import type { Pokemon } from "../api/pokeapi.js";

export type OwnedPokemon = Pokemon & {
    level: number;
    experience: number;

    currentHP: number;
};