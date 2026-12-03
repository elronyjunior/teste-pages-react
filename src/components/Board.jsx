// Tabuleiro 3x3 do Jogo da Velha: renderiza 9 botões e destaca a linha vencedora.

// Gera o nome acessível de uma casa (ex.: "Linha 1, coluna 2: X").
function getCellLabel(index, value) {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;
  const content = value ? value : 'vazia';
  return `Linha ${row}, coluna ${col}: ${content}`;
}

export default function Board({ board, winningLine, onPlay, disabled }) {
  const cells = Array.isArray(board) ? board : Array(9).fill(null);
  const winLine = Array.isArray(winningLine) ? winningLine : [];

  return (
    <div className="board" role="grid" aria-label="Tabuleiro do jogo da velha">
      {cells.map((value, index) => {
        const classes = ['cell'];
        if (value === 'X') classes.push('cell--x');
        if (value === 'O') classes.push('cell--o');
        if (winLine.includes(index)) classes.push('cell--win');

        return (
          <button
            key={index}
            type="button"
            className={classes.join(' ')}
            aria-label={getCellLabel(index, value)}
            disabled={Boolean(disabled) || value !== null}
            onClick={() => onPlay && onPlay(index)}
          >
            {value}
          </button>
        );
      })}
    </div>
  );
}
