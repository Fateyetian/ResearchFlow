from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routes import feeds, notes, config

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="ResearchFlow API - AI-powered research platform"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(feeds.router, prefix="/api/feeds", tags=["feeds"])
app.include_router(notes.router, prefix="/api/notes", tags=["notes"])
app.include_router(config.router, prefix="/api/config", tags=["config"])


@app.get("/")
async def root():
    return {
        "message": "ResearchFlow API",
        "version": settings.APP_VERSION,
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
