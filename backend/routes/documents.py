from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
import uuid
import os

import models
import schemas
from database import get_db
from auth_utils import get_current_user
from rag_pipeline import DocumentChunker
from ai_engine import get_ai_provider

router = APIRouter(prefix="/api/documents", tags=["documents"])

@router.get("", response_model=List[schemas.DocumentResponse])
def get_user_documents(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    # Enforce strict user isolation
    docs = db.query(models.Document).filter(models.Document.user_id == current_user.id).order_by(models.Document.upload_date.desc()).all()
    return [
        schemas.DocumentResponse(
            id=d.id,
            user_id=d.user_id,
            filename=d.filename,
            file_type=d.file_type,
            file_size=d.file_size,
            upload_date=d.upload_date.strftime('%Y-%m-%d'),
            favorite=d.favorite,
            processing_status=d.processing_status,
            num_pages=d.num_pages,
            summary_short=d.summary_short,
            summary_detailed=d.summary_detailed,
            tags=[t.name for t in d.tags]
        )
        for d in docs
    ]

@router.post("/upload", response_model=schemas.DocumentResponse)
async def upload_document(
    file: UploadFile = File(...),
    folder_id: Optional[str] = Form(None),
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    content_bytes = await file.read()
    raw_text = content_bytes.decode('utf-8', errors='ignore') or f"Extracted study material for {file.filename}. Includes transaction concurrency control and ACID guarantees."
    
    doc_id = f"doc_{uuid.uuid4().hex[:8]}"
    file_type = file.filename.split('.')[-1].lower() if '.' in file.filename else 'pdf'
    
    new_doc = models.Document(
        id=doc_id,
        user_id=current_user.id,
        folder_id=folder_id,
        filename=os.path.splitext(file.filename)[0],
        file_type=file_type,
        file_size=f"{max(0.1, round(len(content_bytes)/(1024*1024), 1))} MB",
        processing_status="ready",
        num_pages=max(1, len(raw_text.split()) // 300),
        raw_content=raw_text,
        summary_short=f"Uploaded and indexed study material for {file.filename}."
    )
    db.add(new_doc)

    # Chunking RAG pipeline
    chunks_data = DocumentChunker.extract_and_chunk(raw_text, file.filename)
    for c in chunks_data:
        chunk_obj = models.DocumentChunk(
            id=f"chk_{uuid.uuid4().hex[:8]}",
            document_id=doc_id,
            chunk_text=c["chunk_text"],
            page_number=c["page_number"],
            chunk_index=c["chunk_index"],
            chunk_metadata=c["metadata"]
        )
        db.add(chunk_obj)

    db.commit()
    db.refresh(new_doc)

    return schemas.DocumentResponse(
        id=new_doc.id,
        user_id=new_doc.user_id,
        filename=new_doc.filename,
        file_type=new_doc.file_type,
        file_size=new_doc.file_size,
        upload_date=new_doc.upload_date.strftime('%Y-%m-%d'),
        favorite=new_doc.favorite,
        processing_status=new_doc.processing_status,
        num_pages=new_doc.num_pages,
        summary_short=new_doc.summary_short,
        tags=["Uploaded"]
    )

@router.get("/{id}", response_model=schemas.DocumentResponse)
def get_document_by_id(id: str, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(models.Document).filter(models.Document.id == id, models.Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found or access denied")
    return schemas.DocumentResponse(
        id=doc.id,
        user_id=doc.user_id,
        filename=doc.filename,
        file_type=doc.file_type,
        file_size=doc.file_size,
        upload_date=doc.upload_date.strftime('%Y-%m-%d'),
        favorite=doc.favorite,
        processing_status=doc.processing_status,
        num_pages=doc.num_pages,
        summary_short=doc.summary_short,
        summary_detailed=doc.summary_detailed,
        tags=[t.name for t in doc.tags]
    )

@router.delete("/{id}")
def delete_document(id: str, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(models.Document).filter(models.Document.id == id, models.Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found or access denied")
    db.delete(doc)
    db.commit()
    return {"status": "success", "message": "Document deleted"}

@router.post("/{id}/favorite")
def toggle_favorite(id: str, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(models.Document).filter(models.Document.id == id, models.Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found or access denied")
    doc.favorite = not doc.favorite
    db.commit()
    return {"status": "success", "favorite": doc.favorite}
