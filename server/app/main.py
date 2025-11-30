from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .routers import health, rooms

app = FastAPI(title=settings.app_name)

app.add_middleware(
  CORSMiddleware,
  allow_origins=settings.cors_origins,
  allow_methods=["*"],
  allow_headers=["*"],
  allow_credentials=True,
)

app.include_router(health.router, prefix=settings.api_prefix)
app.include_router(rooms.router, prefix=settings.api_prefix)


@app.get("/")
async def root():
  return {"message": "NumberGame Cloud API is running."}

