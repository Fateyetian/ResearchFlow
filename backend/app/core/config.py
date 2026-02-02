from pydantic_settings import BaseSettings
from typing import List
import yaml
from pathlib import Path


class Settings(BaseSettings):
    # App
    APP_NAME: str = "ResearchFlow"
    APP_VERSION: str = "0.1.0"

    # Database (SQLite default for local dev)
    DATABASE_URL: str = "sqlite:///./researchflow.db"

    # Redis
    REDIS_URL: str = "redis://localhost:6379/0"

    # LLM
    GROQ_API_KEY: str = ""

    # Auth
    CLERK_SECRET_KEY: str = ""

    # CORS
    CORS_ORIGINS: List[str] = ["http://localhost:3000"]

    class Config:
        env_file = ".env"
        extra = "ignore"
        case_sensitive = True


try:
    settings = Settings()
except Exception as e:
    print(f"Warning: Could not load settings from .env: {e}")
    settings = Settings(_env_file=None)


def load_config():
    """Load configuration from config.yaml"""
    # Try multiple possible locations
    possible_paths = [
        Path(__file__).parent.parent.parent / "config.yaml",  # backend/../config.yaml
        Path(__file__).parent.parent.parent.parent / "config.yaml",  # ResearchFlow/config.yaml
        Path.cwd() / "config.yaml",  # Current directory
        Path.cwd().parent / "config.yaml",  # Parent directory
    ]

    config_path = None
    for path in possible_paths:
        if path.exists():
            config_path = path
            break

    if not config_path:
        raise FileNotFoundError(f"Config file not found. Searched in: {[str(p) for p in possible_paths]}")

    with open(config_path, 'r', encoding='utf-8') as f:
        config = yaml.safe_load(f)

    return config


# Global config instance
try:
    app_config = load_config()
except FileNotFoundError as e:
    print(f"Warning: {e}")
    # Provide default config for development
    app_config = {
        "llm": {
            "primary": {
                "provider": "groq",
                "model": "llama-3.1-70b-versatile",
                "api_key": "",
                "temperature": 0.7,
                "max_tokens": 2000
            }
        },
        "data_sources": {},
        "app": {
            "name": "ResearchFlow",
            "version": "0.1.0"
        }
    }
