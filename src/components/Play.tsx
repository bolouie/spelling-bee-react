import { useState } from "react";
import { Hive } from "./Hive";
import { Controls } from "./Controls";
import { shuffle } from "../utils/shuffle";
import { WordPreview } from "./WordPreview";
import type { GameState, Puzzle } from "../types";
import { StatusMessage } from "./StatusMessage";
import type { GameAction } from "../utils/gameReducer"

type PlayProps = {
    puzzle: Puzzle;
    state: GameState;
    dispatch: (action: GameAction) => void;
}

export function Play({ puzzle, state, dispatch }: PlayProps) {
    const [letterOrder, setLetterOrder] = useState(puzzle.outerLetters);

    function handleShuffle() {
        setLetterOrder(shuffle(letterOrder));
    }

    function handleSelect(letter: string) {
        dispatch({ type: "letterAdded", letter })
    }

    function handleDelete() {
        dispatch({ type: "letterDeleted" })
    }

    function handleSubmit() {
        dispatch({ type: "wordSubmitted", puzzle })
    }

    return (
        <section aria-labelledby="play-heading">
            <h2 id="play-heading" className="visually-hidden">Puzzle</h2>
            <StatusMessage message={state.message} />
            <WordPreview word={state.currentInput} />
            <Hive centerLetter={puzzle.centerLetter} outerLetters={letterOrder} onSelect={handleSelect} />
            <Controls onShuffle={handleShuffle} onDelete={handleDelete} onEnter={handleSubmit} />
        </section>
    )
}
