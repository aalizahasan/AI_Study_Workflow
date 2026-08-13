from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from database import engine, get_db
import models
from ai_engine import get_ai_provider

from routes import auth, documents, tutor, quizzes, flashcards, notes, planner, analytics, search

# Initialize database schema
models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="StudyFlow AI Backend API",
    description="Production-quality FastAPI backend for StudyFlow AI study workspace SaaS",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register route routers
app.include_router(auth.router)
app.include_router(documents.router)
app.include_router(tutor.router)
app.include_router(quizzes.router)
app.include_router(flashcards.router)
app.include_router(notes.router)
app.include_router(planner.router)
app.include_router(analytics.router)
app.include_router(search.router)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "app": "StudyFlow AI API",
        "docs_url": "/docs",
        "version": "1.0.0"
    }

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}

@app.get("/api/ai/test-connection")
async def test_ai_connection():
    provider = get_ai_provider()
    return await provider.test_connection()
