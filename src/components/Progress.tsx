import { ScoreTracker } from "./ScoreTracker";
import type { Puzzle } from "../types";
import { getRank, scoreWords } from "../utils/scoring";
import { FoundWords } from "./FoundWords";

type ProgressProps = {
    puzzle: Puzzle;
    foundWords: string[];
}

export function Progress({ puzzle, foundWords }: ProgressProps) {

    const score = scoreWords(foundWords, puzzle.pangrams);
    const maxScore = scoreWords(puzzle.answers, puzzle.pangrams);
    const rank = getRank(score, maxScore);

    return (
        <section aria-labelledby="progress-heading">
            <h2 id="progress-heading" className="visually-hidden">Rank: {rank}, Score: {score}</h2>
            <ScoreTracker rank={rank} score={score} />
            <FoundWords words={foundWords} />
        </section>
    )
}