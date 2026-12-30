import { expect, test } from "vitest";
import samplePuzzle from "../data/sample-puzzle.json";
import { gameReducer, initialGame } from "./gameReducer";

test("adds a good word and clears the input", () => {
    const before = { ...initialGame, currentInput: "CHIN" };

    const after = gameReducer(before, { type: "wordSubmitted", puzzle: samplePuzzle });

    expect(after).toEqual({
        foundWords: ["CHIN"],
        currentInput: "",
        message: "Good!"
    });
});

test("doesn't add a word that's already found", () => {
    const before = { ...initialGame, foundWords: ["CHIN"], currentInput: "CHIN" };

    const after = gameReducer(before, { type: "wordSubmitted", puzzle: samplePuzzle });

    expect(after).toEqual({
        foundWords: ["CHIN"],
        currentInput: "",
        message: "Already found",
    });
});

test("can't add words with less than 4 letters", () => {
    const before = { ...initialGame, currentInput: "CHI" };

    const after = gameReducer(before, { type: "wordSubmitted", puzzle: samplePuzzle });

    expect(after).toEqual({
        foundWords: [],
        currentInput: "",
        message: "Too short",
    });
});

