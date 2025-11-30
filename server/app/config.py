from pydantic_settings import BaseSettings


class Settings(BaseSettings):
  app_name: str = "NumberGame Cloud API"
  api_prefix: str = "/api"
  cors_origins: list[str] = ["http://localhost:5173"]
  database_url: str = "sqlite:///./dev.db"  # placeholder

  class Config:
    env_file = ".env"


settings = Settings()

