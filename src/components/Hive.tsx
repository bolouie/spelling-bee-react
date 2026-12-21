import { LetterButton } from './LetterButton';

type HiveProps = {
    centerLetter: string;
    outerLetters: string[];
    onSelect: (letter: string) => void;
}

export function Hive({ centerLetter, outerLetters, onSelect }: HiveProps) {
    return (
        <div role="group" aria-label="Letters">

            <LetterButton letter={centerLetter} isCenter onSelect={onSelect} />
            {outerLetters.map((letter) => (
                <LetterButton key={letter} letter={letter} isCenter={false} onSelect={onSelect} />
            ))}
        </div>
    );
}