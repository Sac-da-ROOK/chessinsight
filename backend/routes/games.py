from fastapi import APIRouter, UploadFile, File, HTTPException
from models.schemas import GameUploadResponse
from services.pgn_parser import parse_pgn
from services.stockfish_analyzer import analyze_game

router = APIRouter(prefix="/api/games", tags=["games"])


@router.post("/upload", response_model=GameUploadResponse)
async def upload_game(file: UploadFile = File(...)):
    if not file.filename.endswith(".pgn"):
        raise HTTPException(status_code=400, detail="File must be a .pgn file")

    contents = await file.read()

    try:
        pgn_text = contents.decode("utf-8")
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="File is not valid text")

    result = parse_pgn(pgn_text)

    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])

    return result


@router.post("/analyze")
async def analyze_game_endpoint(file: UploadFile = File(...)):
    if not file.filename.endswith(".pgn"):
        raise HTTPException(status_code=400, detail="File must be a .pgn file")

    contents = await file.read()

    try:
        pgn_text = contents.decode("utf-8")
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="File is not valid text")

    result = analyze_game(pgn_text)

    if not result["success"]:
        raise HTTPException(status_code=400, detail=result["error"])

    return result


@router.post("/upload-and-analyze")
async def upload_and_analyze(file: UploadFile = File(...)):
    if not file.filename.endswith(".pgn"):
        raise HTTPException(status_code=400, detail="File must be a .pgn file")

    contents = await file.read()

    try:
        pgn_text = contents.decode("utf-8")
    except UnicodeDecodeError:
        raise HTTPException(status_code=400, detail="File is not valid text")

    parsed = parse_pgn(pgn_text)
    if not parsed["success"]:
        raise HTTPException(status_code=400, detail=parsed["error"])

    analysis = analyze_game(pgn_text)
    if not analysis["success"]:
        raise HTTPException(status_code=400, detail=analysis["error"])

    return {
        "white_player": parsed["white_player"],
        "black_player": parsed["black_player"],
        "event": parsed["event"],
        "result": parsed["result"],
        "move_count": parsed["move_count"],
        "moves": analysis["moves"],
        "summary": analysis["summary"],
    }