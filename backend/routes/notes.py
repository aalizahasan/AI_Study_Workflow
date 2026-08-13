from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import uuid

import models
import schemas
from database import get_db
from auth_utils import get_current_user
from ai_engine import get_ai_provider

router = APIRouter(prefix="/api/notes", tags=["notes"])

@router.get("", response_model=List[schemas.NoteResponse])
def get_notes(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    notes = db.query(models.Note).filter(models.Note.user_id == current_user.id).order_by(models.Note.updated_at.desc()).all()
    return [
        schemas.NoteResponse(
            id=n.id,
            title=n.title,
            content=n.content,
            favorite=n.favorite,
            updated_at=n.updated_at.strftime('%Y-%m-%d')
        ) for n in notes
    ]

@router.post("", response_model=schemas.NoteResponse)
def create_note(req: schemas.NoteCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    new_note = models.Note(
        id=f"note_{uuid.uuid4().hex[:8]}",
        user_id=current_user.id,
        folder_id=req.folder_id,
        title=req.title,
        content=req.content
    )
    db.add(new_note)
    db.commit()
    db.refresh(new_note)

    return schemas.NoteResponse(
        id=new_note.id,
        title=new_note.title,
        content=new_note.content,
        favorite=new_note.favorite,
        updated_at=new_note.updated_at.strftime('%Y-%m-%d')
    )

@router.patch("/{id}", response_model=schemas.NoteResponse)
def update_note(id: str, req: schemas.NoteUpdate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    note = db.query(models.Note).filter(models.Note.id == id, models.Note.user_id == current_user.id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found or access denied")

    if req.title is not None:
        note.title = req.title
    if req.content is not None:
        note.content = req.content
    if req.favorite is not None:
        note.favorite = req.favorite

    db.commit()
    db.refresh(note)

    return schemas.NoteResponse(
        id=note.id,
        title=note.title,
        content=note.content,
        favorite=note.favorite,
        updated_at=note.updated_at.strftime('%Y-%m-%d')
    )

@router.delete("/{id}")
def delete_note(id: str, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    note = db.query(models.Note).filter(models.Note.id == id, models.Note.user_id == current_user.id).first()
    if not note:
        raise HTTPException(status_code=404, detail="Note not found or access denied")
    db.delete(note)
    db.commit()
    return {"status": "success", "message": "Note deleted"}
