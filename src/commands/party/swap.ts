import type { State } from "../../types/state.js";
import { saveGame } from "../../storage/game_storage.js";


export async function commandPartySwap(
    state: State,
    ...args: string[]
): Promise<void> {

    if (args.length < 2) {
        console.log("Usage: party swap <slot1> <slot2>");
        return;
    }

    const first = Number(args[0]) - 1;
    const second = Number(args[1]) - 1;

    if (
        Number.isNaN(first) ||
        Number.isNaN(second) ||
        first < 0 ||
        second < 0 ||
        first >= state.party.length ||
        second >= state.party.length
    ) {
        console.log("Invalid party slots.");
        return;
    }

    [state.party[first], state.party[second]] =
        [state.party[second], state.party[first]];
        await saveGame(state);

    console.log("Party updated!");
}