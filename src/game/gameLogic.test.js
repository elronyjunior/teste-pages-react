import { describe, it, expect } from 'vitest';
import {
  WIN_LINES,
  createEmptyBoard,
  calculateWinner,
  isDraw,
  getNextPlayer,
} from './gameLogic.js';

// Monta um tabuleiro a partir de uma string de 9 caracteres ('X', 'O' ou '-').
function boardFrom(str) {
  return str.split('').map((ch) => (ch === '-' ? null : ch));
}

describe('createEmptyBoard', () => {
  it('cria um array com 9 casas nulas', () => {
    const board = createEmptyBoard();
    expect(board).toHaveLength(9);
    expect(board.every((cell) => cell === null)).toBe(true);
  });
});

describe('WIN_LINES', () => {
  it('possui 8 trincas de índices', () => {
    expect(WIN_LINES).toHaveLength(8);
    WIN_LINES.forEach((line) => expect(line).toHaveLength(3));
  });
});

describe('calculateWinner', () => {
  it('detecta vitória em linha', () => {
    const result = calculateWinner(boardFrom('XXX-O-O--'));
    expect(result).toEqual({ winner: 'X', line: [0, 1, 2] });
  });

  it('detecta vitória em coluna', () => {
    const result = calculateWinner(boardFrom('OX-OX-O--'));
    expect(result).toEqual({ winner: 'O', line: [0, 3, 6] });
  });

  it('detecta vitória em diagonal', () => {
    const result = calculateWinner(boardFrom('X-O-XO--X'));
    expect(result).toEqual({ winner: 'X', line: [0, 4, 8] });
  });

  it('detecta a diagonal secundária', () => {
    const result = calculateWinner(boardFrom('X-O-O-O-X'));
    expect(result.winner).toBe('O');
    expect(result.line).toEqual([2, 4, 6]);
  });

  it('retorna null para tabuleiro vazio', () => {
    expect(calculateWinner(createEmptyBoard())).toBeNull();
  });

  it('retorna null em jogo em andamento sem vencedor', () => {
    expect(calculateWinner(boardFrom('XO--X----'))).toBeNull();
  });
});

describe('isDraw', () => {
  it('retorna true quando cheio e sem vencedor', () => {
    expect(isDraw(boardFrom('XOXXOOOXX'))).toBe(true);
  });

  it('retorna false quando há vencedor mesmo com tabuleiro cheio', () => {
    expect(isDraw(boardFrom('XXXOOXOXO'))).toBe(false);
  });

  it('retorna false quando ainda há casas vazias', () => {
    expect(isDraw(createEmptyBoard())).toBe(false);
  });
});

describe('getNextPlayer', () => {
  it('alterna entre X e O', () => {
    expect(getNextPlayer('X')).toBe('O');
    expect(getNextPlayer('O')).toBe('X');
  });
});
