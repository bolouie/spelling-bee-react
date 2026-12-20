import { useState } from "react";
import { Hive } from "./Hive";
import { Controls } from "./Controls";
import { shuffle } from "../utils/shuffle";

type PlayProps = {
    centerLetter: string;
    outerLetters: string[];
}

export function Play({ centerLetter, outerLetters }: PlayProps) {
    const [letterOrder, setLetterOrder] = useState(outerLetters);

    function handleShuffle() {
        setLetterOrder(shuffle(letterOrder));
    }

    return (
        <section aria-labelledby="play-heading">
            <h2 id="play-heading" className="visually-hidden">Puzzle</h2>
            <Hive centerLetter={centerLetter} outerLetters={letterOrder} />
            <Controls onShuffle={handleShuffle} />
        </section>
    )
}
