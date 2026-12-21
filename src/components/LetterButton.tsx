import styles from './LetterButton.module.css'

type LetterButtonProps = {
    letter: string;
    isCenter: boolean;
    onSelect: (letter: string) => void;
}

export function LetterButton({ letter, isCenter, onSelect }: LetterButtonProps) {
    const className = isCenter ? `${styles.letter} ${styles.center}` : styles.letter;
    const label = isCenter ? `${letter}, centre letter` : undefined;

    return (
        <button type="button" className={className} aria-label={label} onClick={() => onSelect(letter)}>
            {letter}
        </button>
    )
}