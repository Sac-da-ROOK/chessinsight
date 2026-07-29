export interface MoveAnalysis {
  move_number: number;
  san: string;
  color: string;
  score_before: number;
  score_after: number;
  centipawn_loss: number;
  classification: string;
}

export interface GameSummary {
  best: number;
  excellent: number;
  good: number;
  inaccuracies: number;
  mistakes: number;
  blunders: number;
}

export interface GameData {
  white_player: string;
  black_player: string;
  event: string;
  result: string;
  move_count: number;
  moves: MoveAnalysis[];
  summary: GameSummary;
}