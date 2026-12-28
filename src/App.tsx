import { useState } from 'react';
import { Header } from './components/Header';
import { Play } from './components/Play';
import samplePuzzle from './data/sample-puzzle.json';
import type { Puzzle } from './types';
import { Progress } from './components/Progress';
import './App.css';

const puzzle: Puzzle = samplePuzzle;

function App() {
  const [foundWords, setFoundWords] = useState<string[]>([]);

  function handleWordFound(word: string) {
    setFoundWords([...foundWords, word]);
  }

  return (
    <>
      <Header date={puzzle.date} />
      <main>
        <Play puzzle={puzzle} foundWords={foundWords} onWordFound={handleWordFound} />
        <Progress puzzle={puzzle} foundWords={foundWords} />
      </main>
    </>
  )
}

export default App
