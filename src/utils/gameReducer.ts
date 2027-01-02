import type { Puzzle, GameState } from "../types";

export type GameAction =
    | { type: "letterAdded"; letter: string }
    | { type: "letterDeleted" }
    | { type: "wordSubmitted"; puzzle: Puzzle };


export const initialGame: GameState = {
    foundWords: [],
    currentInput: "",
    message: ""
};

export function gameReducer(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case "letterAdded":
            return { ...state, currentInput: state.currentInput + action.letter, message: "" };

        case "letterDeleted":
            return { ...state, currentInput: state.currentInput.slice(0, -1) }

        case "wordSubmitted":
            return submitWord(state, action.puzzle);
    }
}

function submitWord(state: GameState, puzzle: Puzzle): GameState {
    const word = state.currentInput;
    const cleared = { ...state, currentInput: "" };

    if (word.length < 4) {
        return { ...cleared, message: "Too short" };
    } else if (!word.includes(puzzle.centerLetter)) {
        return {
            ...cleared, message: `Missing center letter: ${puzzle.centerLetter}`
        }
    } else if (state.foundWords.includes(word)) {
        return { ...cleared, message: "Already found" };
    } else if (!puzzle.answers.includes(word)) {
        return { ...cleared, message: "Not in word list" };
    } else {
        return {
            ...cleared,
            foundWords: [...state.foundWords, word],
            message: puzzle.pangrams.includes(word) ? "Pangram!" : "Good!",
        };
    }
}