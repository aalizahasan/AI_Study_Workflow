from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
import uuid

import models
import schemas
from database import get_db
from auth_utils import get_current_user
from ai_engine import get_ai_provider

router = APIRouter(prefix="/api/tutor", tags=["tutor"])

@router.post("/chat", response_model=schemas.MessageSchema)
async def tutor_chat(req: schemas.ChatRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    # Verify document ownership if supplied
    chunks = []
    if req.document_id:
        doc = db.query(models.Document).filter(models.Document.id == req.document_id, models.Document.user_id == current_user.id).first()
        if doc:
            db_chunks = db.query(models.DocumentChunk).filter(models.DocumentChunk.document_id == doc.id).all()
            chunks = [{"chunk_text": c.chunk_text, "page_number": c.page_number} for c in db_chunks]

    provider = get_ai_provider()
    res = await provider.ask_question(req.message, req.mode or "Explain", chunks)

    # Store message in DB conversation
    conv_id = req.conversation_id
    if not conv_id:
        conv = models.Conversation(
            id=f"conv_{uuid.uuid4().hex[:8]}",
            user_id=current_user.id,
            document_id=req.document_id,
            title=req.message[:30]
        )
        db.add(conv)
        db.commit()
        conv_id = conv.id

    msg_obj = models.Message(
        id=f"msg_{uuid.uuid4().hex[:8]}",
        conversation_id=conv_id,
        role="assistant",
        content=res["answer"],
        citations_json=", ".join(res.get("citations", []))
    )
    db.add(msg_obj)
    db.commit()

    return schemas.MessageSchema(
        id=msg_obj.id,
        role="assistant",
        content=msg_obj.content,
        citations=res.get("citations", []),
        created_at=msg_obj.created_at.strftime('%H:%M')
    )

@router.get("/conversations", response_model=List[schemas.ConversationResponse])
def get_conversations(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    convs = db.query(models.Conversation).filter(models.Conversation.user_id == current_user.id).order_by(models.Conversation.updated_at.desc()).all()
    res = []
    for c in convs:
        msgs = db.query(models.Message).filter(models.Message.conversation_id == c.id).all()
        res.append(schemas.ConversationResponse(
            id=c.id,
            title=c.title,
            document_id=c.document_id,
            created_at=c.created_at.strftime('%Y-%m-%d'),
            messages=[
                schemas.MessageSchema(
                    id=m.id,
                    role=m.role,
                    content=m.content,
                    citations=m.citations_json.split(", ") if m.citations_json else [],
                    created_at=m.created_at.strftime('%H:%M')
                ) for m in msgs
            ]
        ))
    return res
