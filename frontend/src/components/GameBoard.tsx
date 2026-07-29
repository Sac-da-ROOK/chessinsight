import { useMemo } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";

interface GameBoardProps {
    moves: string[];
    currentMoveIndex: number;
    onMoveChange: (index: number) => void;
}

function GameBoard({ moves, currentMoveIndex, onMoveChange }: GameBoardProps) {
    const fen = useMemo(() => {
        const chess = new Chess();
        for (let i = 0; i < currentMoveIndex; i++) {
            chess.move(moves[i]);
        }
        return chess.fen();
    }, [currentMoveIndex, moves]);

    return (
        <div className="flex flex-col items-center gap-4">
            <div className="w-96">
                <Chessboard position={fen} arePiecesDraggable={false} />
            </div>

            <div className="flex gap-2">
                <button
                    onClick={() => onMoveChange(0)}
                    className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
                >
                    ⏮ Start
                </button>
                <button
                    onClick={() => onMoveChange(Math.max(0, currentMoveIndex - 1))}
                    className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
                >
                    ◀ Back
                </button>
                <button
                    onClick={() => onMoveChange(Math.min(moves.length, currentMoveIndex + 1))}
                    className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
                >
                    Forward ▶
                </button>
                <button
                    onClick={() => onMoveChange(moves.length)}
                    className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600"
                >
                    End ⏭
                </button>
            </div>

            <p className="text-gray-400 text-sm">
                Move {currentMoveIndex} of {moves.length}
            </p>
        </div>
    );
}

export default GameBoard;