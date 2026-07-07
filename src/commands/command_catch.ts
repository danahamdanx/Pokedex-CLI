import type { State } from "../types/state.js";
import { saveGame } from "../storage/game_storage.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  const name = args[0];

  console.log(`Throwing a Pokeball at ${name}...`);

  const pokemon = await state.pokeAPI.fetchPokemon(name);

  // فرصة الإمساك
  const chance = Math.random();
  const difficulty = pokemon.base_experience / 300;

  if (chance > difficulty) {
    console.log(`${pokemon.name} was caught!`);
    
const hp =
    pokemon.stats.find(
        s => s.stat.name === "hp"
    )?.base_stat ?? 1;

const ownedPokemon = {
    ...pokemon,
    level: 1,
    experience: 0,
    currentHP: hp,
};

state.pokedex[pokemon.name] = ownedPokemon;
    await saveGame(state);
    console.log("You may now inspect it with the inspect command.");
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}