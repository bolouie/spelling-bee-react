import { useReducer } from 'react';
import { gameReducer, initialGame } from '../utils/gameReducer';
import { Play } from './Play';
import { Progress } from './Progress';
import type { Puzzle } from '../types';


type GameProps = {
    puzzle: Puzzle;
}

export function Game({ puzzle }: GameProps) {
    const [state, dispatch] = useReducer(gameReducer, initialGame);

    return (
        <>
            <Play puzzle={puzzle} state={state} dispatch={dispatch} />
            <Progress puzzle={puzzle} foundWords={state.foundWords} />
        </>
    )

}