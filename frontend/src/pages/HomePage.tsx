import GameUpload from "../components/GameUpload";

function HomePage() {
    return (
        <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center gap-8 p-4">
            <h1 className="text-4xl font-bold text-white">ChessInsight ♟️</h1>
            <GameUpload />
        </div>
    );
}

export default HomePage;