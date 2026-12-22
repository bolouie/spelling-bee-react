import { useState } from "react";
import { Hive } from "./Hive";
import { Controls } from "./Controls";
import { shuffle } from "../utils/shuffle";
import { WordPreview } from "./WordPreview";
import type { Puzzle } from "../types";

type PlayProps = {
    puzzle: Puzzle;
}

export function Play({ puzzle }: PlayProps) {
    const [letterOrder, setLetterOrder] = useState(puzzle.outerLetters);
    const [currentInput, setCurrentInput] = useState("");

    function handleShuffle() {
        setLetterOrder(shuffle(letterOrder));
    }

    function handleSelect(letter: string) {
        setCurrentInput(currentInput + letter);
    }

    function handleDelete() {
        setCurrentInput(currentInput.slice(0, -1));
    }

    return (
        <section aria-labelledby="play-heading">
            <h2 id="play-heading" className="visually-hidden">Puzzle</h2>
            <WordPreview word={currentInput} />
            <Hive centerLetter={puzzle.centerLetter} outerLetters={letterOrder} onSelect={handleSelect} />
            <Controls onShuffle={handleShuffle} onDelete={handleDelete} />
        </section>
    )
}
