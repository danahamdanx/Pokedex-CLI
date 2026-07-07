import type { State } from "../../types/state.js";
import { commandPartyAdd } from "./add.js";
import { commandPartyRemove } from "./remove.js";
import { commandPartySwap } from "./swap.js";
import { commandPartyInspect } from "./inspect.js";

export async function commandParty(
  state: State,
  ...args: string[]
): Promise<void> {

  if (args.length === 0) {
console.log("Your Party:");

if (state.party.length === 0) {
  console.log("(empty)");
  return;
}

state.party.forEach((pokemon, index) => {
  const maxHP =
    pokemon.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 0;

  const types = pokemon.types
    .map((t) => t.type.name)
    .join(" / ");

  console.log(`${index + 1}. ${pokemon.name}`);
  console.log(`   Lv. ${pokemon.level}`);
  console.log(`   HP: ${pokemon.currentHP}/${maxHP}`);
  console.log(`   Type: ${types}`);
  console.log();
});

    return;
  }

  const subcommand = args[0];

  switch (subcommand) {
    case "add":
      await commandPartyAdd(state, ...args.slice(1));
      break;
    
    case "remove":
      await commandPartyRemove(state, ...args.slice(1));
      break;

    case "swap":
      await commandPartySwap(state, ...args.slice(1));
      break;

    case "inspect":
    await commandPartyInspect(state, ...args.slice(1));
    break;

    default:
      console.log("Unknown party command.");
  }
}