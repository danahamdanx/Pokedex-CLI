import type { State } from "../types/state.js";
import { saveGame } from "../storage/game_storage.js";

const XP_REWARD = 50;

export async function commandBattle(
    state: State,
    ...args: string[]
): Promise<void> {

    if (args.length === 0) {
        console.log("Usage: battle <pokemon>");
        return;
    }

    const player = state.pokedex[args[0]];

    if (!player) {
        console.log("You haven't caught that pokemon.");
        return;
    }

    if (player.currentHP <= 0) {
        console.log(`${player.name} has fainted.`);
        return;
    }

    console.log("Searching for a wild Pokemon...");

    const wild = await state.pokeAPI.fetchRandomPokemon();

    console.log(`Wild ${wild.name} appeared!`);

    const attack =
    player.stats.find(s => s.stat.name === "attack")?.base_stat ?? 0;

const defense =
    player.stats.find(s => s.stat.name === "defense")?.base_stat ?? 0;

const speed =
    player.stats.find(s => s.stat.name === "speed")?.base_stat ?? 0;

const playerPower =
    attack +
    defense +
    speed +
    player.level * 15;

     const wildAttack =
    wild.stats.find(s => s.stat.name === "attack")?.base_stat ?? 0;

const wildDefense =
    wild.stats.find(s => s.stat.name === "defense")?.base_stat ?? 0;

const wildSpeed =
    wild.stats.find(s => s.stat.name === "speed")?.base_stat ?? 0;

const wildPower =
    wildAttack +
    wildDefense +
    wildSpeed;

    console.log();

if (playerPower >= wildPower) {

    console.log(`${player.name} won the battle!`);

    player.experience += XP_REWARD;

    while (player.experience >= 100) {

        player.experience -= 100;

        player.level++;

        console.log(`${player.name} leveled up!`);
        console.log(`Level ${player.level}`);
    }

    console.log(`+${XP_REWARD} XP`);

} else {

    console.log(`${player.name} lost the battle...`);

    player.currentHP = 0;
}

await saveGame(state);
}