import { Header } from './components/Header';
import { Play } from './components/Play';
import samplePuzzle from './data/sample-puzzle.json';
import type { Puzzle } from './types';
import './App.css';

const puzzle: Puzzle = samplePuzzle;

function App() {

  return (
    <>
      <Header date={puzzle.date} />
      <main>
        <Play puzzle={puzzle} />
      </main>
    </>
  )
}

export default App
