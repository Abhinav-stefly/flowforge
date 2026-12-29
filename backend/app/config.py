from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Typed settings, read from environment variables or .env."""

    model_config = SettingsConfigDict(env_file=".env")

    database_url: str  # required: the app refuses to start without it
    cors_origins: list[str] = ["http://localhost:5173"]


settings = Settings()