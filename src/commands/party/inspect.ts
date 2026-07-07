import type { State } from "../../types/state.js";
export async function commandPartyInspect(
    state: State,
    ...args: string[]
): Promise<void> {

    if (args.length === 0) {
        console.log("Usage: party inspect <slot|pokemon>");
        return;
    }

    let pokemon;

    const first = Number(args[0]);

    if (!Number.isNaN(first)) {
        pokemon = state.party[first - 1];
    } else {
        pokemon = state.party.find(
            p => p.name === args[0]
        );
    }

    if (!pokemon) {
        console.log("Pokemon not found in your party.");
        return;
    }

    console.log(`Name: ${pokemon.name}`);
    console.log(`Level: ${pokemon.level}`);
    console.log(`Experience: ${pokemon.experience}`);
    console.log(`Height: ${pokemon.height}`);
    console.log(`Weight: ${pokemon.weight}`);

    console.log("\nStats:");

    pokemon.stats.forEach(stat => {
        console.log(` - ${stat.stat.name}: ${stat.base_stat}`);
    });

    console.log("\nTypes:");

    pokemon.types.forEach(type => {
        console.log(` - ${type.type.name}`);
    });
}