import React from 'react';

/**
 * Placar da sessão: vitórias de X, empates e vitórias de O.
 * Destaca o jogador da vez enquanto a partida não terminou.
 */
function Scoreboard({ scores, currentPlayer, finished }) {
  const safeScores = scores || { X: 0, O: 0, draws: 0 };

  // Só destaca o jogador da vez se a partida ainda estiver em andamento
  const isActive = (player) => !finished && currentPlayer === player;

  return (
    <div className="scoreboard" aria-label="Placar da sessão">
      <div
        className={`score score--x${isActive('X') ? ' score--active' : ''}`}
        aria-current={isActive('X') ? 'true' : undefined}
      >
        <span className="score__label">Jogador X</span>
        <span className="score__value">{safeScores.X}</span>
      </div>

      <div className="score score--draws">
        <span className="score__label">Empates</span>
        <span className="score__value">{safeScores.draws}</span>
      </div>

      <div
        className={`score score--o${isActive('O') ? ' score--active' : ''}`}
        aria-current={isActive('O') ? 'true' : undefined}
      >
        <span className="score__label">Jogador O</span>
        <span className="score__value">{safeScores.O}</span>
      </div>
    </div>
  );
}

export default Scoreboard;
