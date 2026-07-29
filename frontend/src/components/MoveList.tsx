import type { MoveAnalysis } from "../types/chess";

interface MoveListProps {
    moves: MoveAnalysis[];
    currentMoveIndex: number;
    onMoveClick: (index: number) => void;
}

const classificationColor: Record<string, string> = {
    best: "text-green-400",
    excellent: "text-blue-400",
    good: "text-teal-400",
    inaccuracy: "text-yellow-400",
    mistake: "text-orange-400",
    blunder: "text-red-500",
};

const classificationIcon: Record<string, string> = {
    best: "✓",
    excellent: "!",
    good: "·",
    inaccuracy: "?!",
    mistake: "?",
    blunder: "??",
};

function MoveList({ moves, currentMoveIndex, onMoveClick }: MoveListProps) {
    return (
        <div className="bg-gray-800 rounded-lg p-4 w-64 max-h-96 overflow-y-auto">
            <h3 className="text-white font-semibold mb-3">Moves</h3>
            <div className="space-y-1">
                {moves.map((move, index) => (
                    <button
                        key={index}
                        onClick={() => onMoveClick(index + 1)}
                        className={`w-full text-left px-2 py-1 rounded text-sm flex justify-between items-center
              ${currentMoveIndex === index + 1
                                ? "bg-gray-600"
                                : "hover:bg-gray-700"
                            }`}
                    >
                        <span className="text-gray-400 w-8">
                            {move.color === "white" ? `${move.move_number}.` : ""}
                        </span>
                        <span className="text-white flex-1">{move.san}</span>
                        <span className={`${classificationColor[move.classification]} font-bold`}>
                            {classificationIcon[move.classification]}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default MoveList;