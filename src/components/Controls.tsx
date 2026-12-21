type ControlsProps = {
    onDelete: () => void;
    onShuffle: () => void;
}

export function Controls({ onDelete, onShuffle }: ControlsProps) {
    return (
        <>
            <button type="button" onClick={onDelete}>
                Delete
            </button>
            <button type="button" onClick={onShuffle}>
                Shuffle
            </button>
        </>
    )

}