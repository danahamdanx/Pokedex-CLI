import { readFile, writeFile } from "node:fs/promises";
import type { Pokemon } from "../api/pokeapi.js";
import type { State } from "../types/state.js";
import { OwnedPokemon } from "../types/pokemon.js";

const FILE_NAME = "save.json";

export type SaveData = {
  pokedex: Record<string, OwnedPokemon>;
  party: string[];
};

export async function loadGame(): Promise<SaveData> {
  try {
    const data = await readFile(FILE_NAME, "utf8");
    return JSON.parse(data);
  } catch {
    return {
      pokedex: {},
      party: [],
    };
  }
}

export async function saveGame(state: State): Promise<void> {
  const data: SaveData = {
    pokedex: state.pokedex,
    party: state.party.map((pokemon) => pokemon.name),
  };

  await writeFile(FILE_NAME, JSON.stringify(data, null, 2));
}