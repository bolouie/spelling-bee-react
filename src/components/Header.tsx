type HeaderProps = {
    date: string;
}

export function Header({ date }: HeaderProps) {
    const longDate = new Date(`${date}T00:00`).toLocaleDateString("en-CA", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

    return (
        <header>
            <h1>Spelling Bee</h1>
            <time dateTime={date}>{longDate}</time>
            <ul className="button-group">
                <li><button>Rules</button></li>
                <li><button>Hints</button></li>
                <li><button>Stats</button></li>
            </ul>
        </header>
    )
}