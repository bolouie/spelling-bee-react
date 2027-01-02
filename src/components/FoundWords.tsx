type FoundWordsProps = {
    words: string[];
}

export function FoundWords({ words }: FoundWordsProps) {
    const label = words.length === 1 ? " word" : " words";

    return (
        <details>
            <summary>You have found {words.length}{label}</summary>
            <ul>
                {words.toSorted().map((word) => (
                    <li key={word}>{word}</li>
                ))}
            </ul>
        </details>
    )
}