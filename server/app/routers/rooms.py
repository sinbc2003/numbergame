from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/rooms", tags=["rooms"])


class RoomCreateRequest(BaseModel):
  title: str
  mode: str = "cost"


@router.get("", summary="임시 방 목록")
async def list_rooms():
  return [
    {"gameId": "G24-001", "title": "테스트 방", "mode": "cost", "status": "waiting"},
  ]


@router.post("", summary="새 방 생성")
async def create_room(payload: RoomCreateRequest):
  # TODO: persist to DB
  return {"gameId": "G24-002", "title": payload.title, "mode": payload.mode}

