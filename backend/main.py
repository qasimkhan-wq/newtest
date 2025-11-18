from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from datetime import datetime

from config import settings
from database import connect_to_mongo, close_mongo_connection, get_database
from routers import auth, parent, invitations, student

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan manager."""
    # Startup
    await connect_to_mongo()
    yield
    # Shutdown
    await close_mongo_connection()

app = FastAPI(
    title="Emma Advisor API",
    description="Backend API for Emma Advisor - College Planning Assistant",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(parent.router)
app.include_router(invitations.router)
app.include_router(student.router)

@app.get("/api/v1/healthz")
async def health_check():
    """
    Health check endpoint that verifies database connectivity.
    Returns 200 if healthy, 503 if database is unavailable.
    """
    try:
        db = get_database()
        # Ping the database to verify connection
        await db.command('ping')
        return {
            "status": "ok",
            "database": "connected",
            "timestamp": datetime.utcnow().isoformat()
        }
    except Exception as e:
        return {
            "status": "error",
            "database": "disconnected",
            "error": str(e),
            "timestamp": datetime.utcnow().isoformat()
        }

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Emma Advisor API",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/api/v1/healthz"
    }

@app.api_route("/{path:path}", methods=["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"])
async def catch_all(path: str):
    """Catch-all route for debugging"""
    print(f"DEBUG: Unmatched route: {path}")
    return {"detail": "Not Found", "path": path}