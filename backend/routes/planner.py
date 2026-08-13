from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import json
import uuid

import models
import schemas
from database import get_db
from auth_utils import get_current_user

router = APIRouter(prefix="/api/planner", tags=["planner"])

@router.post("/generate", response_model=schemas.StudyPlanResponse)
def generate_study_plan(req: schemas.PlanGenerateRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    plan_id = f"plan_{uuid.uuid4().hex[:8]}"
    target_sub = req.exam_title.split()[0] if req.exam_title else "Computer Science"

    new_plan = models.StudyPlan(
        id=plan_id,
        user_id=current_user.id,
        exam_title=req.exam_title,
        exam_date=req.exam_date,
        target_subject=target_sub
    )
    db.add(new_plan)

    weeks_data = [
        {"week": 1, "title": "Week 1: Transactions & ACID Properties", "topics": ["Atomicity WAL Rules", "Consistency Invariants"], "status": "done"},
        {"week": 2, "title": "Week 2: Lock Protocols & Concurrency", "topics": ["Strict 2PL vs 2PL", "Deadlock Graph Cycles"], "status": "current"},
        {"week": 3, "title": "Week 3: Indexing & Vector Search", "topics": ["B+ Trees", "HNSW Vector Graphs"], "status": "pending"},
        {"week": 4, "title": "Week 4: Final Revision & Timed Quizzes", "topics": ["Mock Exams", "Flashcard Active Drill"], "status": "pending"}
    ]

    task_schemas = []
    for w in weeks_data:
        task_id = f"task_{uuid.uuid4().hex[:8]}"
        task_obj = models.StudyTask(
            id=task_id,
            study_plan_id=plan_id,
            week_number=w["week"],
            title=w["title"],
            topics_json=json.dumps(w["topics"]),
            status=w["status"]
        )
        db.add(task_obj)
        task_schemas.append(schemas.StudyTaskSchema(
            id=task_id,
            week_number=w["week"],
            title=w["title"],
            topics=w["topics"],
            status=w["status"]
        ))

    db.commit()

    return schemas.StudyPlanResponse(
        id=plan_id,
        exam_title=new_plan.exam_title,
        exam_date=new_plan.exam_date,
        target_subject=new_plan.target_subject,
        tasks=task_schemas
    )

@router.get("", response_model=List[schemas.StudyPlanResponse])
def get_plans(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    plans = db.query(models.StudyPlan).filter(models.StudyPlan.user_id == current_user.id).order_by(models.StudyPlan.created_at.desc()).all()
    res = []
    for p in plans:
        tasks = db.query(models.StudyTask).filter(models.StudyTask.study_plan_id == p.id).all()
        t_schemas = [
            schemas.StudyTaskSchema(
                id=t.id,
                week_number=t.week_number,
                title=t.title,
                topics=json.loads(t.topics_json) if t.topics_json else [],
                status=t.status
            ) for t in tasks
        ]
        res.append(schemas.StudyPlanResponse(
            id=p.id,
            exam_title=p.exam_title,
            exam_date=p.exam_date,
            target_subject=p.target_subject,
            tasks=t_schemas
        ))
    return res
