import { createInterface, type Interface } from "node:readline";
import { commandExit } from "../commands/command_exit.js";
import { commandHelp } from "../commands/command_help.js";
import { PokeAPI } from "../api/pokeapi.js";
import { commandMap } from "../commands/command_map.js";
import { commandMapBack } from "../commands/command_mapb.js";
import { commandExplore } from "../commands/command_explore.js";
import type { OwnedPokemon } from "./pokemon.js";
import { commandCatch } from "../commands/command_catch.js";
import { commandInspect } from "../commands/command_inspect.js";
import { commandPokedex } from "../commands/command_pokedex.js";
import { loadGame} from "../storage/game_storage.js";
import { commandParty } from "../commands/party/party.js";
import { commandTrain } from "../commands/command_train.js";
import { commandHeal } from "../commands/command_heal.js";
import { commandBattle } from "../commands/command_battle.js";

export type CLICommand = {
  name: string;
  description: string;
callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;

  nextLocationsURL: string | null;
  prevLocationsURL: string | null;

  pokedex: Record<string, OwnedPokemon>;
  party: OwnedPokemon[];
};

export async function initState(): Promise<State> {  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
    
  });

  const state = {} as State;

  state.rl = rl;
  state.pokeAPI = new PokeAPI();
  state.nextLocationsURL = null;
  state.prevLocationsURL = null;
  const save = await loadGame();

  state.pokedex = save.pokedex;

  state.party = save.party
  .map((name) => save.pokedex[name])
  .filter((pokemon): pokemon is OwnedPokemon => pokemon !== undefined);


  state.commands = {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays the next 20 location areas",
      callback: commandMap,
},
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: commandMapBack,
},

    explore: {
      name: "explore",
      description: "Explore a location area",
      callback: commandExplore,
},
    catch: {
      name: "catch",
      description: "Catch a Pokemon",
      callback: commandCatch,
},
    inspect: {
      name: "inspect",
      description: "Inspect a caught Pokemon",
      callback: commandInspect,
},
    pokedex: {
      name: "pokedex",
      description: "List your caught Pokemon",
      callback: commandPokedex,
},
    party: {
    name: "party",
    description: "Show your current party",
    callback: commandParty,
},
    train: {
    name: "train",
    description: "Train one of your Pokemon",
    callback: commandTrain,
},
    heal: {
    name: "heal",
    description: "Heal your party",
    callback: commandHeal,
},
    battle: {
    name: "battle",
    description: "Battle against a random wild Pokemon",
    callback: commandBattle,
},
  };

  return state;
}