import { useState } from "react";
import { Hive } from "./Hive";
import { Controls } from "./Controls";
import { shuffle } from "../utils/shuffle";
import { getRank, scoreWords } from "../utils/scoring";
import { WordPreview } from "./WordPreview";
import type { Puzzle } from "../types";
import { StatusMessage } from "./StatusMessage";
import { ScoreTracker } from "./ScoreTracker";

type PlayProps = {
    puzzle: Puzzle;
    foundWords: string[];
    onWordFound: (word: string) => void;
}

export function Play({ puzzle, foundWords, onWordFound }: PlayProps) {
    const [letterOrder, setLetterOrder] = useState(puzzle.outerLetters);
    const [currentInput, setCurrentInput] = useState("");
    const [message, setMessage] = useState("");

    const score = scoreWords(foundWords, puzzle.pangrams);
    const maxScore = scoreWords(puzzle.answers, puzzle.pangrams);
    const rank = getRank(score, maxScore);

    function handleShuffle() {
        setLetterOrder(shuffle(letterOrder));
    }

    function handleSelect(letter: string) {
        setCurrentInput(currentInput + letter);
        setMessage("");
    }

    function handleDelete() {
        setCurrentInput(currentInput.slice(0, -1));
    }

    function handleSubmit() {
        if (currentInput.length < 4) {
            setMessage("Too short");
        } else if (!currentInput.includes(puzzle.centerLetter)) {
            setMessage(`Missing center letter: ${puzzle.centerLetter}`);
        } else if (foundWords.includes(currentInput)) {
            setMessage("Already found");
        } else if (!puzzle.answers.includes(currentInput)) {
            setMessage("Not in word list");
        } else {
            onWordFound(currentInput);
            setMessage(puzzle.pangrams.includes(currentInput) ? "Pangram!" : "Good!");
        }
        setCurrentInput("");

    }

    return (
        <section aria-labelledby="play-heading">
            <h2 id="play-heading" className="visually-hidden">Puzzle</h2>
            <ScoreTracker rank={rank} score={score} />
            <StatusMessage message={message} />
            <WordPreview word={currentInput} />
            <Hive centerLetter={puzzle.centerLetter} outerLetters={letterOrder} onSelect={handleSelect} />
            <Controls onShuffle={handleShuffle} onDelete={handleDelete} onEnter={handleSubmit} />
        </section>
    )
}
