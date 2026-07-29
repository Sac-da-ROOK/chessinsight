import chess
import chess.engine
import chess.pgn
import io
from pathlib import Path

STOCKFISH_PATH = Path(__file__).parent.parent / "engines" / "stockfish.exe"

def classify_move(centipawn_loss: float) -> str:
    """
    Classify a move based on centipawns lost vs the best move.
    Thresholds match what Chess.com and Lichess use.
    """
    if centipawn_loss < 10:
        return "best"
    elif centipawn_loss < 25:
        return "excellent"
    elif centipawn_loss < 50:
        return "good"
    elif centipawn_loss < 100:
        return "inaccuracy"
    elif centipawn_loss < 200:
        return "mistake"
    else:
        return "blunder"


def analyze_game(pgn_text: str, depth: int = 15) -> dict:
    """
    Analyze every move in a PGN game using Stockfish.
    Returns a list of per-move analysis plus summary stats.
    """
    pgn_io = io.StringIO(pgn_text)
    game = chess.pgn.read_game(pgn_io)

    if game is None:
        return {"success": False, "error": "Could not parse PGN"}

    analysis = []
    board = game.board()

    try:
        with chess.engine.SimpleEngine.popen_uci(str(STOCKFISH_PATH)) as engine:
            for move in game.mainline_moves():
                # Get Stockfish's evaluation BEFORE the move is played
                # This tells us what the best move was and its score
                info_before = engine.analyse(board, chess.engine.Limit(depth=depth))
                score_before = info_before["score"].white().score(mate_score=10000)

                # Get the SAN notation before pushing (same reason as pgn_parser)
                san = board.san(move)
                board.push(move)

                # Get evaluation AFTER the move
                info_after = engine.analyse(board, chess.engine.Limit(depth=depth))
                score_after = info_after["score"].white().score(mate_score=10000)

                # Centipawn loss: how much worse is this position vs the best move?
                # We flip sign for black's moves since score is always from white's perspective
                if board.turn == chess.WHITE:
                    # Black just moved — higher score = better for white = black lost material
                    cp_loss = score_before - score_after if score_before and score_after else 0
                else:
                    # White just moved — lower score = better for black = white lost material
                    cp_loss = score_after - score_before if score_before and score_after else 0

                cp_loss = max(0, cp_loss)  # Loss can't be negative
                classification = classify_move(cp_loss)

                analysis.append({
                    "move_number": board.fullmove_number,
                    "san": san,
                    "color": "black" if board.turn == chess.WHITE else "white",
                    "score_before": score_before,
                    "score_after": score_after,
                    "centipawn_loss": cp_loss,
                    "classification": classification,
                })

    except Exception as e:
        return {"success": False, "error": str(e)}

    # Build summary counts
    classifications = [m["classification"] for m in analysis]
    summary = {
        "best": classifications.count("best"),
        "excellent": classifications.count("excellent"),
        "good": classifications.count("good"),
        "inaccuracies": classifications.count("inaccuracy"),
        "mistakes": classifications.count("mistake"),
        "blunders": classifications.count("blunder"),
    }

    return {
        "success": True,
        "moves": analysis,
        "summary": summary,
    }