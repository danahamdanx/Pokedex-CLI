import type { State } from "../types/state.js";
import { saveGame } from "../storage/game_storage.js";

const XP_PER_LEVEL = 100;

export async function commandTrain(
    state: State,
    ...args: string[]
): Promise<void> {

    if (args.length === 0) {
        console.log("Usage: train <pokemon>");
        return;
    }

    const pokemon = state.pokedex[args[0]];

    if (!pokemon) {
        console.log("You haven't caught that pokemon.");
        return;
    }

    const gainedXP = Math.floor(Math.random() * 26) + 15;

    console.log(`Training ${pokemon.name}...`);
    console.log(`+${gainedXP} XP`);

    pokemon.experience += gainedXP;

    while (pokemon.experience >= XP_PER_LEVEL) {
        pokemon.experience -= XP_PER_LEVEL;
        pokemon.level++;

        console.log(`${pokemon.name} leveled up!`);
        console.log(`Level ${pokemon.level}`);
    }

    console.log(
        `Current XP: ${pokemon.experience}/${XP_PER_LEVEL}`
    );

    await saveGame(state);
}