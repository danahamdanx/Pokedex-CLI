import type { State } from "../../types/state.js";
import { saveGame } from "../../storage/game_storage.js";


export async function commandPartyRemove(
  state: State,
  ...args: string[]
): Promise<void> {
  if (args.length === 0) {
    console.log("Usage: party remove <pokemon>");
    return;
  }

  const name = args[0];

  const index = state.party.findIndex(
    (pokemon) => pokemon.name === name
  );

  if (index === -1) {
    console.log(`${name} is not in your party.`);
    return;
  }

  state.party.splice(index, 1);
  await saveGame(state);

  console.log(`${name} was removed from your party.`);
}