export type Puzzle = {
    date: string;
    centerLetter: string;
    outerLetters: string[];
    validLetters: string[];
    pangrams: string[];
    answers: string[];
};

export type GameState = {
    foundWords: string[];
    currentInput: string;
    message: string;
};

export type LoadState =
    | { status: "loading" }
    | { status: "error" }
    | { status: "ready"; puzzle: Puzzle }