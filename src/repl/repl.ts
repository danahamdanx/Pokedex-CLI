import { assert } from "node:console";
import type { State } from "../types/state.js";
import { asyncWrapProviders } from "node:async_hooks";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export function startREPL(state: State): void {
  state.rl.prompt();

  state.rl.on("line",async (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const command = state.commands[words[0]];
    const args = words.slice(1);
 
    if (!command) {
      console.log("Unknown command");
      state.rl.prompt();
      return;
    }

    try {
      await command.callback(state, ...args);
    } catch (err) {
      console.error(err);
    }

    state.rl.prompt();
  });
}