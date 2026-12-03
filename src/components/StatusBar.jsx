import React from 'react';

/**
 * Barra de status: mostra de quem é a vez, o vencedor ou a velha,
 * e os botões de nova partida e zerar placar.
 */
export default function StatusBar({
  winner,
  isDraw,
  currentPlayer,
  onNewGame,
  onResetScore,
}) {
  let message;
  let modifier = '';

  if (winner) {
    message = `Jogador ${winner} venceu!`;
    modifier = 'status__message--win';
  } else if (isDraw) {
    message = 'Deu velha! Empate.';
    modifier = 'status__message--draw';
  } else {
    message = `Vez do jogador ${currentPlayer}`;
  }

  return (
    <div className="status">
      <p className={`status__message ${modifier}`.trim()} role="status" aria-live="polite">
        {message}
      </p>
      <div className="status__actions">
        <button type="button" className="btn btn--primary" onClick={onNewGame}>
          Nova partida
        </button>
        <button type="button" className="btn" onClick={onResetScore}>
          Zerar placar
        </button>
      </div>
    </div>
  );
}
