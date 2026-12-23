const RANKS = [
    { name: "Beginner", at: 0 },
    { name: "Good Start", at: 2 },
    { name: "Moving Up", at: 5 },
    { name: "Good", at: 8 },
    { name: "Solid", at: 15 },
    { name: "Nice", at: 25 },
    { name: "Great", at: 40 },
    { name: "Amazing", at: 50 },
    { name: "Genius", at: 70 },
];

export function getRank(score: number, maxScore: number): string {
    const percent = (score / maxScore) * 100;
    const reached = RANKS.filter((rank) => percent >= rank.at);
    return reached[reached.length - 1].name;
}

export function scoreWord(word: string, pangrams: string[]): number {
    const base = word.length === 4 ? 1 : word.length;
    return pangrams.includes(word) ? base + 7 : base;
}

export function scoreWords(words: string[], pangrams: string[]): number {
    let total = 0;
    for (const word of words) {
        total += scoreWord(word, pangrams);
    }
    return total;
}