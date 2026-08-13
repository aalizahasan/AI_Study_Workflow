from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List, Dict, Any

import models
from database import get_db
from auth_utils import get_current_user

router = APIRouter(prefix="/api/search", tags=["search"])

@router.get("")
def global_search(q: str = Query(..., min_length=1), current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    # Enforce user isolation
    query_str = f"%{q.lower()}%"
    results: List[Dict[str, Any]] = []

    # Documents
    docs = db.query(models.Document).filter(models.Document.user_id == current_user.id, models.Document.filename.ilike(query_str)).all()
    for d in docs:
        results.append({
            "id": d.id,
            "title": d.filename,
            "category": "document",
            "subtitle": f"{d.file_type.upper()} • {d.num_pages} pages",
            "link": f"/app/documents/{d.id}"
        })

    # Notes
    notes = db.query(models.Note).filter(models.Note.user_id == current_user.id, models.Note.title.ilike(query_str)).all()
    for n in notes:
        results.append({
            "id": n.id,
            "title": n.title,
            "category": "note",
            "subtitle": "Study Note",
            "link": "/app/notes"
        })

    # Quizzes
    quizzes = db.query(models.Quiz).filter(models.Quiz.user_id == current_user.id, models.Quiz.title.ilike(query_str)).all()
    for qz in quizzes:
        results.append({
            "id": qz.id,
            "title": qz.title,
            "category": "quiz",
            "subtitle": f"Quiz • {qz.num_questions} questions",
            "link": "/app/quizzes"
        })

    return results
