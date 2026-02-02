from fastapi import APIRouter
from app.core.config import app_config, load_config

router = APIRouter()


@router.get("/")
async def get_config():
    """
    Get current application configuration
    """
    return app_config


@router.post("/reload")
async def reload_config():
    """
    Reload configuration from config.yaml
    """
    try:
        global app_config
        app_config = load_config()
        return {"message": "Configuration reloaded successfully"}
    except Exception as e:
        return {"error": str(e)}, 500
