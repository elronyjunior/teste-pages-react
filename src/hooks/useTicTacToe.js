import { useCallback, useState } from 'react';
import {
  createEmptyBoard,
  calculateWinner,
  isDraw as checkDraw,
  getNextPlayer,
} from '../game/gameLogic';

// Placar inicial da sessão.
const INITIAL_SCORES = { X: 0, O: 0, draws: 0 };

// Hook que gerencia a partida atual e o placar da sessão.
export function useTicTacToe() {
  const [board, setBoard] = useState(createEmptyBoard);
  const [currentPlayer, setCurrentPlayer] = useState('X');
  // Quem começou a partida atual (alterna a cada nova partida).
  const [starter, setStarter] = useState('X');
  const [scores, setScores] = useState(INITIAL_SCORES);

  const result = calculateWinner(board);
  const winner = result ? result.winner : null;
  const winningLine = result ? result.line : null;
  const isDraw = checkDraw(board);

  // Realiza uma jogada; ignora casas ocupadas ou partida encerrada.
  // O placar é atualizado aqui, uma única vez, no momento em que a partida termina.
  const play = useCallback(
    (index) => {
      if (!Number.isInteger(index) || index < 0 || index > 8) return;
      if (board[index] || winner || isDraw) return;

      const nextBoard = board.slice();
      nextBoard[index] = currentPlayer;
      setBoard(nextBoard);

      const next = calculateWinner(nextBoard);
      if (next) {
        setScores((prev) => ({ ...prev, [next.winner]: prev[next.winner] + 1 }));
      } else if (checkDraw(nextBoard)) {
        setScores((prev) => ({ ...prev, draws: prev.draws + 1 }));
      } else {
        setCurrentPlayer(getNextPlayer(currentPlayer));
      }
    },
    [board, currentPlayer, winner, isDraw]
  );

  // Limpa o tabuleiro e alterna quem começa.
  const newGame = useCallback(() => {
    const nextStarter = getNextPlayer(starter);
    setStarter(nextStarter);
    setCurrentPlayer(nextStarter);
    setBoard(createEmptyBoard());
  }, [starter]);

  // Zera o placar da sessão.
  const resetScore = useCallback(() => {
    setScores({ ...INITIAL_SCORES });
  }, []);

  return {
    board,
    currentPlayer,
    winner,
    winningLine,
    isDraw,
    scores,
    play,
    newGame,
    resetScore,
  };
}

export default useTicTacToe;
