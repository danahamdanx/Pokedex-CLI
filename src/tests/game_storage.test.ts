import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { existsSync } from "node:fs";
import { unlink } from "node:fs/promises";

import { loadGame, saveGame } from "../storage/game_storage.js";
import type { State } from "../types/state.js";
import { PokeAPI } from "../api/pokeapi.js";

describe("Game Storage", () => {
  beforeEach(async () => {
    if (existsSync("save.json")) {
      await unlink("save.json");
    }
  });

  afterEach(async () => {
    if (existsSync("save.json")) {
      await unlink("save.json");
    }
  });

  test("loads empty save if file doesn't exist", async () => {
    const save = await loadGame();

    expect(save.pokedex).toEqual({});
    expect(save.party).toEqual([]);
  });

  test("saves and loads game correctly", async () => {
    const fakeState = {
      rl: {} as any,
      commands: {},
      pokeAPI: new PokeAPI(),
      nextLocationsURL: null,
      prevLocationsURL: null,
      pokedex: {
        pikachu: {
          name: "pikachu",
        } as any,
      },
      party: [
        {
          name: "pikachu",
        } as any,
      ],
    } satisfies State;

    await saveGame(fakeState);

    const loaded = await loadGame();

    expect(loaded.pokedex.pikachu.name).toBe("pikachu");
    expect(loaded.party).toEqual(["pikachu"]);
  });
});