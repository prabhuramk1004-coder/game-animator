
export type Player = 'X' | 'O' | null;

export interface WinnerInfo {
  winner: Player;
  line: number[] | null;
  isDraw: boolean;
}

export interface Scores {
  X: number;
  O: number;
}
