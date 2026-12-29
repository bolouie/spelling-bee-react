import { useReducer } from 'react';
import { gameReducer, initialGame } from './utils/gameReducer';
import { Header } from './components/Header';
import { Play } from './components/Play';
import samplePuzzle from './data/sample-puzzle.json';
import type { Puzzle } from './types';
import { Progress } from './components/Progress';
import './App.css';

const puzzle: Puzzle = samplePuzzle;

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialGame);

  return (
    <>
      <Header date={puzzle.date} />
      <main>
        <Play puzzle={puzzle} state={state} dispatch={dispatch} />
        <Progress puzzle={puzzle} foundWords={state.foundWords} />
      </main>
    </>
  )
}

export default App
