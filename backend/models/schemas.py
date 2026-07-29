from pydantic import BaseModel
from typing import Optional


class GameUploadResponse(BaseModel):
    success: bool
    white_player: Optional[str] = None
    black_player: Optional[str] = None
    event: Optional[str] = None
    result: Optional[str] = None
    move_count: int = 0
    moves: list[str] = []
    error: Optional[str] = None