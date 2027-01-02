type ScoreTrackerProps = {
    rank: string;
    score: number;
}

export function ScoreTracker({ rank, score }: ScoreTrackerProps) {
    return (
        <p>
            Rank: {rank}, Score: {score}
        </p>
    )
}