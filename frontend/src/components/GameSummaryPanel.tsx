import type { GameSummary } from "../types/chess";

interface GameSummaryPanelProps {
  summary: GameSummary;
}

function GameSummaryPanel({ summary }: GameSummaryPanelProps) {
  const total = Object.values(summary).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-gray-800 rounded-lg p-4 w-64">
      <h3 className="text-white font-semibold mb-3">Game Summary</h3>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-green-400">✓ Best</span>
          <span className="text-white">{summary.best}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-blue-400">! Excellent</span>
          <span className="text-white">{summary.excellent}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-teal-400">· Good</span>
          <span className="text-white">{summary.good}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-yellow-400">?! Inaccuracy</span>
          <span className="text-white">{summary.inaccuracies}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-orange-400">? Mistake</span>
          <span className="text-white">{summary.mistakes}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-red-500">?? Blunder</span>
          <span className="text-white">{summary.blunders}</span>
        </div>
        <div className="border-t border-gray-600 pt-2 flex justify-between">
          <span className="text-gray-400">Total moves</span>
          <span className="text-white">{total}</span>
        </div>
      </div>
    </div>
  );
}

export default GameSummaryPanel;