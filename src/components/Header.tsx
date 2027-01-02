type HeaderProps = {
    date: string;
}

export function Header({ date }: HeaderProps) {
    const longDate = new Date(`${date}T00:00`).toLocaleDateString("en-CA", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

    return (
        <header>
            <h1>Spelling Bee</h1>
            <time dateTime={date}>{longDate}</time>
        </header>
    )
}