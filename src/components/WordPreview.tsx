type WordPreviewProps = {
    word: string;
}

export function WordPreview({ word }: WordPreviewProps) {
    return (
        <p aria-live="polite">
            {word}
        </p>
    )
}
