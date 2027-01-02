type ControlsProps = {
    onDelete: () => void;
    onShuffle: () => void;
    onEnter: () => void;
}

export function Controls({ onDelete, onShuffle, onEnter }: ControlsProps) {
    return (
        <>
            <button type="button" onClick={onDelete}>
                Delete
            </button>
            <button type="button" onClick={onShuffle}>
                Shuffle
            </button>
            <button type="button" onClick={onEnter}>
                Enter
            </button>
        </>
    )

}