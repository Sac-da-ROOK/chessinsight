import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { GameData } from "../types/chess";


function GameUpload() {
    const navigate = useNavigate();
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setError(null);
        setLoading(true);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("http://127.0.0.1:8000/api/games/upload-and-analyze", {
                method: "POST",
                body: formData,
            });

            const data: GameData = await res.json();

            if (!res.ok) {
                setError((data as any).detail || "Upload failed");
            } else {
                navigate("/games/temp", { state: { gameData: data } });
            }
        } catch (err) {
            setError("Could not connect to server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-800 rounded-lg p-6 max-w-xl w-full">
            <h2 className="text-xl font-semibold text-white mb-4">Upload a Game</h2>

            <input
                type="file"
                accept=".pgn"
                onChange={handleFileChange}
                className="text-gray-300 mb-4"
            />

            {loading && <p className="text-gray-400">Parsing game...</p>}
            {error && <p className="text-red-400 mt-2">Error: {error}</p>}
        </div>
    );
}

export default GameUpload;