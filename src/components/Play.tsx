import { Hive } from "./Hive";

type PlayProps = {
    centerLetter: string;
    outerLetters: string[];
}

export function Play({ centerLetter, outerLetters }: PlayProps) {
    return (
        <section aria-labelledby="play-heading">
            <h2 id="play-heading" className="visually-hidden">Puzzle</h2>
            <Hive centerLetter={centerLetter} outerLetters={outerLetters} />
        </section>
    )
}
