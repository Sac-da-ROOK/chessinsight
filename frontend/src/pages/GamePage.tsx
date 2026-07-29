import { useState } from "react";
import { useLocation } from "react-router-dom";
import GameBoard from "../components/GameBoard";
import MoveList from "../components/MoveList";
import GameSummaryPanel from "../components/GameSummaryPanel";
import EvalGraph from "../components/EvalGraph";
import type { GameData } from "../types/chess";

function GamePage() {
  const location = useLocation();
  const gameData = location.state?.gameData as GameData | undefined;
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);

  if (!gameData) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <p className="text-gray-400">
          No game data found. Please upload a game first.
        </p>
      </div>
    );
  }

  const sanMoves = gameData.moves.map((m) => m.san);

  return (
    <div className="min-h-screen bg-gray-900 p-8 text-white">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">
          {gameData.white_player} vs {gameData.black_player}
        </h1>
        <p className="text-gray-400">
          {gameData.event} · {gameData.result}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 justify-center items-start">
        <div className="flex flex-col gap-4 w-96">
          <GameBoard
            moves={sanMoves}
            currentMoveIndex={currentMoveIndex}
            onMoveChange={setCurrentMoveIndex}
          />
          <EvalGraph
            moves={gameData.moves}
            currentMoveIndex={currentMoveIndex}
            onMoveClick={setCurrentMoveIndex}
          />
        </div>

        <div className="flex flex-col gap-4">
          <GameSummaryPanel summary={gameData.summary} />
          <MoveList
            moves={gameData.moves}
            currentMoveIndex={currentMoveIndex}
            onMoveClick={setCurrentMoveIndex}
          />
        </div>
      </div>
    </div>
  );
}

export default GamePage;