type StatusMessageProps = {
    message: string;
}

export function StatusMessage({ message }: StatusMessageProps) {
    return (
        <p role="status" aria-live="polite">
            {message}
        </p>
    )
}