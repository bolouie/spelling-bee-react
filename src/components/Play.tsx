import { useState } from "react";
import { Hive } from "./Hive";
import { Controls } from "./Controls";
import { shuffle } from "../utils/shuffle";
import { WordPreview } from "./WordPreview";

type PlayProps = {
    centerLetter: string;
    outerLetters: string[];
}

export function Play({ centerLetter, outerLetters }: PlayProps) {
    const [letterOrder, setLetterOrder] = useState(outerLetters);
    const [currentInput, setCurrentInput] = useState("");

    function handleShuffle() {
        setLetterOrder(shuffle(letterOrder));
    }

    function handleSelect(letter: string) {
        setCurrentInput(currentInput + letter);
    }

    return (
        <section aria-labelledby="play-heading">
            <h2 id="play-heading" className="visually-hidden">Puzzle</h2>
            <WordPreview word={currentInput} />
            <Hive centerLetter={centerLetter} outerLetters={letterOrder} onSelect={handleSelect} />
            <Controls onShuffle={handleShuffle} />
        </section>
    )
}
