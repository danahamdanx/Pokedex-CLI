import type { State } from "../../types/state.js";
import { saveGame } from "../../storage/game_storage.js";

export async function commandPartyAdd(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Usage: party add <pokemon>");
    return;
  }

  const name = args[0];

  const pokemon = state.pokedex[name];

  if (!pokemon) {
    console.log(`You haven't caught ${name} yet.`);
    return;
  }

  if (state.party.find((p) => p.name === name)) {
    console.log(`${name} is already in your party.`);
    return;
  }

  if (state.party.length >= 6) {
    console.log("Your party is full (6 Pokemon).");
    return;
  }

  state.party.push(pokemon);
  await saveGame(state);

  console.log(`${name} was added to your party.`);
}