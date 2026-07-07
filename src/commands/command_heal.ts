import type { State } from "../types/state.js";
import { saveGame } from "../storage/game_storage.js";

export async function commandHeal(
  state: State
): Promise<void> {

  for (const pokemon of state.party) {

    const maxHP =
      pokemon.stats.find(
        s => s.stat.name === "hp"
      )?.base_stat ?? 1;

    pokemon.currentHP = maxHP;
  }

  await saveGame(state);

  console.log("Your party has been fully healed!");
}