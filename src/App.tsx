import { useState } from 'react';
import { Game } from './components/Game';
import type { LoadState } from './types';
import { Header } from './components/Header';
import type { Puzzle } from './types';
import { useEffect } from 'react';

import './App.css';

const date = "2026-12-22"; // change to "2026-12-25" to test the error state

function App() {
  const [load, setLoad] = useState<LoadState>({ status: "loading" })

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
  }, []);

  return (
    <>
      <Header date={date} />
      <main>
        {load.status === "loading" && <p role="status">Loading the puzzle...</p>}
        {load.status === "error" && <p role="alert">Error loading the puzzle.</p>}
        {load.status === "ready" && <Game puzzle={load.puzzle} />}
      </main>
    </>
  );
};

export default App
