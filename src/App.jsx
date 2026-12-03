import React from 'react';
import { useTicTacToe } from './hooks/useTicTacToe';
import Board from './components/Board';
import Scoreboard from './components/Scoreboard';
import StatusBar from './components/StatusBar';

// Componente raiz: compõe título, placar, tabuleiro e barra de status.
export default function App() {
  const {
    board,
    currentPlayer,
    winner,
    winningLine,
    isDraw,
    scores,
    play,
    newGame,
    resetScore,
  } = useTicTacToe();

  // A partida terminou quando há vencedor ou empate.
  const finished = Boolean(winner) || isDraw;

  return (
    <main className="app">
      <h1 className="app__title">Jogo da Velha</h1>

      <Scoreboard
        scores={scores}
        currentPlayer={currentPlayer}
        finished={finished}
      />

      <Board
        board={board}
        winningLine={winningLine}
        onPlay={play}
        disabled={finished}
      />

      <StatusBar
        winner={winner}
        isDraw={isDraw}
        currentPlayer={currentPlayer}
        onNewGame={newGame}
        onResetScore={resetScore}
      />
    </main>
  );
}
