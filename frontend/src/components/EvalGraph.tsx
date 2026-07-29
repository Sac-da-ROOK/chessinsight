import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ReferenceLine,
    ResponsiveContainer,
} from "recharts";
import type { MoveAnalysis } from "../types/chess";

interface EvalGraphProps {
    moves: MoveAnalysis[];
    currentMoveIndex: number;
    onMoveClick: (index: number) => void;
}

interface ChartPoint {
    moveIndex: number;
    label: string;
    score: number;
    classification: string;
}

const classificationColor: Record<string, string> = {
    best: "#4ade80",
    excellent: "#60a5fa",
    good: "#2dd4bf",
    inaccuracy: "#facc15",
    mistake: "#fb923c",
    blunder: "#ef4444",
};

const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    const color = classificationColor[payload.classification] || "#9ca3af";
    return <circle cx={cx} cy={cy} r={4} fill={color} stroke="none" />;
};

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const point: ChartPoint = payload[0].payload;
        const score = point.score;
        const display =
            Math.abs(score) >= 9000
                ? score > 0
                    ? "Mate for White"
                    : "Mate for Black"
                : `${score > 0 ? "+" : ""}${(score / 100).toFixed(2)}`;

        return (
            <div className="bg-gray-800 border border-gray-600 rounded px-3 py-2 text-sm">
                <p className="text-white font-semibold">{point.label}</p>
                <p className="text-gray-300">Eval: {display}</p>
                <p style={{ color: classificationColor[point.classification] }}>
                    {point.classification}
                </p>
            </div>
        );
    }
    return null;
};

function EvalGraph({ moves, currentMoveIndex, onMoveClick }: EvalGraphProps) {
    // Build chart data — start with the initial position (score 0)
    const data: ChartPoint[] = [
        { moveIndex: 0, label: "Start", score: 0, classification: "best" },
        ...moves.map((move, i) => ({
            moveIndex: i + 1,
            label: `${move.move_number}. ${move.color === "white" ? "" : "..."}${move.san}`,
            // Clamp score to ±1000 so one massive advantage doesn't squash the rest
            score: Math.max(-1000, Math.min(1000, move.score_after ?? 0)),
            classification: move.classification,
        })),
    ];

    return (
        <div className="bg-gray-800 rounded-lg p-4 w-full">
            <h3 className="text-white font-semibold mb-3">Evaluation</h3>
            <ResponsiveContainer width="100%" height={160}>
                <LineChart
                    data={data}
                    onClick={(e: any) => {
                        if (e?.activePayload?.[0]) {
                            onMoveClick(e.activePayload[0].payload.moveIndex);
                        }
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="label" hide />
                    <YAxis
                        domain={[-1000, 1000]}
                        tickFormatter={(v) => `${v > 0 ? "+" : ""}${(v / 100).toFixed(0)}`}
                        tick={{ fill: "#9ca3af", fontSize: 11 }}
                        width={40}
                    />
                    {/* Zero line — equal position */}
                    <ReferenceLine y={0} stroke="#6b7280" strokeWidth={1} />
                    {/* Current move indicator */}
                    {currentMoveIndex > 0 && (
                        <ReferenceLine
                            x={data[currentMoveIndex]?.label}
                            stroke="#a78bfa"
                            strokeWidth={2}
                        />
                    )}
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#6366f1"
                        strokeWidth={2}
                        dot={<CustomDot />}
                        activeDot={{ r: 6, fill: "#a78bfa" }}
                    />
                </LineChart>
            </ResponsiveContainer>
            <p className="text-gray-400 text-xs mt-1">
                Click on a point to jump to that move. Scores are in centipawns (1/100 of a pawn).
            </p>
        </div>
    );
}

export default EvalGraph;