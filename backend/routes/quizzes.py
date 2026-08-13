from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import json
import uuid

import models
import schemas
from database import get_db
from auth_utils import get_current_user
from ai_engine import get_ai_provider

router = APIRouter(prefix="/api/quizzes", tags=["quizzes"])

@router.post("/generate", response_model=schemas.QuizResponse)
async def generate_quiz(req: schemas.QuizGenerateRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc_title = "Database Systems"
    if req.document_id:
        doc = db.query(models.Document).filter(models.Document.id == req.document_id, models.Document.user_id == current_user.id).first()
        if doc:
            doc_title = doc.filename

    provider = get_ai_provider()
    questions_raw = await provider.generate_quiz(doc_title, req.num_questions, req.difficulty)

    quiz_id = f"quiz_{uuid.uuid4().hex[:8]}"
    new_quiz = models.Quiz(
        id=quiz_id,
        user_id=current_user.id,
        document_id=req.document_id,
        title=f"{doc_title[:30]} Mastery Quiz",
        num_questions=len(questions_raw),
        difficulty=req.difficulty
    )
    db.add(new_quiz)

    q_schemas = []
    for q in questions_raw:
        q_id = f"q_{uuid.uuid4().hex[:8]}"
        q_obj = models.QuizQuestion(
            id=q_id,
            quiz_id=quiz_id,
            question_text=q["text"],
            question_type=q["type"],
            options_json=json.dumps(q.get("options", [])),
            correct_answer=q["correct_answer"],
            explanation=q["explanation"],
            topic=q["topic"]
        )
        db.add(q_obj)
        q_schemas.append(schemas.QuestionSchema(
            id=q_id,
            text=q["text"],
            type=q["type"],
            options=q.get("options", []),
            correct_answer=q["correct_answer"],
            explanation=q["explanation"],
            topic=q["topic"]
        ))

    db.commit()

    return schemas.QuizResponse(
        id=quiz_id,
        title=new_quiz.title,
        num_questions=new_quiz.num_questions,
        difficulty=new_quiz.difficulty,
        questions=q_schemas
    )

@router.get("", response_model=List[schemas.QuizResponse])
def get_quizzes(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    quizzes = db.query(models.Quiz).filter(models.Quiz.user_id == current_user.id).order_by(models.Quiz.created_at.desc()).all()
    res = []
    for q in quizzes:
        questions = db.query(models.QuizQuestion).filter(models.QuizQuestion.quiz_id == q.id).all()
        q_schemas = [
            schemas.QuestionSchema(
                id=item.id,
                text=item.question_text,
                type=item.question_type,
                options=json.loads(item.options_json) if item.options_json else [],
                correct_answer=item.correct_answer,
                explanation=item.explanation,
                topic=item.topic
            ) for item in questions
        ]
        res.append(schemas.QuizResponse(
            id=q.id,
            title=q.title,
            num_questions=q.num_questions,
            difficulty=q.difficulty,
            questions=q_schemas
        ))
    return res

@router.post("/{id}/attempt", response_model=schemas.QuizAttemptResponse)
def submit_attempt(id: str, req: schemas.QuizAttemptRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    quiz = db.query(models.Quiz).filter(models.Quiz.id == id, models.Quiz.user_id == current_user.id).first()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found or access denied")

    pct = round((req.score / req.total_questions) * 100, 1) if req.total_questions > 0 else 0
    attempt_id = f"att_{uuid.uuid4().hex[:8]}"

    attempt = models.QuizAttempt(
        id=attempt_id,
        quiz_id=quiz.id,
        user_id=current_user.id,
        score=req.score,
        percentage=pct,
        time_taken_seconds=req.time_taken_seconds
    )
    db.add(attempt)
    db.commit()

    return schemas.QuizAttemptResponse(
        id=attempt_id,
        quiz_id=quiz.id,
        score=req.score,
        percentage=pct,
        weak_topics=["Write-Ahead Logging Protocols"] if pct < 80 else []
    )
