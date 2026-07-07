import { initState } from "./types/state.js";
import { startREPL } from "./repl/repl.js";

async function main(): Promise<void> {
  const state = await initState();
  startREPL(state);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});