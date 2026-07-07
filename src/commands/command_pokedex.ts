import type { State } from "../types/state.js";

export async function commandPokedex(state: State): Promise<void> {
  console.log("Your Pokedex:");

  for (const pokemon of Object.values(state.pokedex)) {
    console.log(` - ${pokemon.name}`);
  }
}