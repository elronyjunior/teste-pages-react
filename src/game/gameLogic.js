// Lógica pura do Jogo da Velha: sem dependências de React ou do DOM.
// Jogadores: 'X' e 'O'. Tabuleiro: array de 9 posições com 'X', 'O' ou null.

// As 8 linhas possíveis de vitória (índices do tabuleiro):
// 0 1 2
// 3 4 5
// 6 7 8
export const WIN_LINES = [
  // linhas
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // colunas
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // diagonais
  [0, 4, 8],
  [2, 4, 6],
];

// Cria um tabuleiro vazio com 9 casas nulas.
export function createEmptyBoard() {
  return Array(9).fill(null);
}

// Procura um vencedor. Retorna { winner, line } ou null se não houver.
export function calculateWinner(board) {
  if (!Array.isArray(board)) return null;

  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }

  return null;
}

// Há empate (velha) quando o tabuleiro está cheio e ninguém venceu.
export function isDraw(board) {
  if (!Array.isArray(board)) return false;
  return board.every((cell) => cell !== null) && calculateWinner(board) === null;
}

// Alterna o jogador da vez entre X e O.
export function getNextPlayer(player) {
  return player === 'X' ? 'O' : 'X';
}
