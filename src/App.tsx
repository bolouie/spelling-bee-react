import { Game } from './components/Game';
import type { Puzzle } from './types';
import samplePuzzle from './data/sample-puzzle.json';


import './App.css';

const puzzle: Puzzle = samplePuzzle;

function App() {

  return (
    <main>
      <Game puzzle={puzzle} />
    </main>
  )
}

export default App
