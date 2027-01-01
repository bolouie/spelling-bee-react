import { useState } from 'react';
import { Game } from './components/Game';
import type { LoadState } from './types';
import { Header } from './components/Header';
import type { Puzzle } from './types';
import { useEffect } from 'react';

import './App.css';

function App() {
  const [load, setLoad] = useState<LoadState>({ status: "loading" })
  const [date, setDate] = useState("2026-12-22");

  useEffect(() => {
    let ignore = false;

    async function loadPuzzle() {

      try {
        // 1. ask for /puzzles(date).json, and wait for the answer
        const response = await fetch(`/puzzles/${date}.json`);
        if (!response.ok) throw new Error(`Status ${response.status}`);

        // 2. read the answer as JSON, and wait for that to finish
        const puzzle: Puzzle = await response.json();

        // 3. set load to ready, with the puzzle we just got
        if (!ignore) setLoad({ status: "ready", puzzle });
      } catch {
        if (!ignore) setLoad({ status: "error" });
      }
    }
    loadPuzzle();
    return () => { ignore = true; };
  }, [date]);

  return (
    <>
      <Header date={date} />
      <main>
        <label htmlFor="puzzle-date">Puzzle</label>
        <select id="puzzle-date" value={date} onChange={(e) => setDate(e.target.value)}>
          <option value="2026-12-22">December 22, 2026</option>
          <option value="2026-12-23">December 23, 2026</option>
        </select>
        {load.status === "loading" && <p role="status">Loading the puzzle...</p>}
        {load.status === "error" && <p role="alert">Error loading the puzzle.</p>}
        {load.status === "ready" && <Game key={load.puzzle.date} puzzle={load.puzzle} />}
      </main>
    </>
  );
};

export default App
