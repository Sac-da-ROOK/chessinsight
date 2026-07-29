import io
import chess.pgn


def parse_pgn(pgn_text: str) -> dict:
    """
    Parses raw PGN text into structured game data.
    Returns a dict matching GameUploadResponse, or an error dict if invalid.
    """
    pgn_io = io.StringIO(pgn_text)
    game = chess.pgn.read_game(pgn_io)

    if game is None:
        return {"success": False, "error": "Could not parse PGN. File may be empty or malformed."}

    headers = game.headers

    # Walk through the mainline moves and collect them in SAN notation (e.g. "e4", "Nf3")
    board = game.board()
    moves = []
    for move in game.mainline_moves():
        moves.append(board.san(move))
        board.push(move)

    if len(moves) == 0:
        return {"success": False, "error": "PGN contains no moves."}

    return {
        "success": True,
        "white_player": headers.get("White", "Unknown"),
        "black_player": headers.get("Black", "Unknown"),
        "event": headers.get("Event", "Unknown"),
        "result": headers.get("Result", "*"),
        "move_count": len(moves),
        "moves": moves,
    }