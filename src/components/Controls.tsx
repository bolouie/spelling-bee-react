type ControlsProps = {
    onShuffle: () => void;
}

export function Controls({ onShuffle }: ControlsProps) {
    return (
        <button type="button" onClick={onShuffle}>
            Shuffle
        </button>
    )

}