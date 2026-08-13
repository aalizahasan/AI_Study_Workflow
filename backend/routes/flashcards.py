from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import uuid

import models
import schemas
from database import get_db
from auth_utils import get_current_user
from ai_engine import get_ai_provider

router = APIRouter(prefix="/api/flashcards", tags=["flashcards"])

@router.post("/generate", response_model=schemas.FlashcardDeckResponse)
async def generate_flashcards(req: schemas.FlashcardGenerateRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc_title = "Database Concepts"
    if req.document_id:
        doc = db.query(models.Document).filter(models.Document.id == req.document_id, models.Document.user_id == current_user.id).first()
        if doc:
            doc_title = doc.filename

    provider = get_ai_provider()
    raw_cards = await provider.generate_flashcards(doc_title)

    deck_id = f"deck_{uuid.uuid4().hex[:8]}"
    new_deck = models.FlashcardDeck(
        id=deck_id,
        user_id=current_user.id,
        document_id=req.document_id,
        title=f"{doc_title[:30]} Flashcard Deck",
        total_cards=len(raw_cards)
    )
    db.add(new_deck)

    card_schemas = []
    for c in raw_cards:
        card_id = f"fc_{uuid.uuid4().hex[:8]}"
        card_obj = models.Flashcard(
            id=card_id,
            deck_id=deck_id,
            front_text=c["front_text"],
            back_text=c["back_text"],
            topic=c.get("topic", "General")
        )
        db.add(card_obj)
        card_schemas.append(schemas.FlashcardSchema(
            id=card_id,
            front_text=c["front_text"],
            back_text=c["back_text"],
            topic=c.get("topic", "General")
        ))

    db.commit()

    return schemas.FlashcardDeckResponse(
        id=deck_id,
        title=new_deck.title,
        total_cards=new_deck.total_cards,
        cards=card_schemas
    )

@router.get("/decks", response_model=List[schemas.FlashcardDeckResponse])
def get_decks(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    decks = db.query(models.FlashcardDeck).filter(models.FlashcardDeck.user_id == current_user.id).order_by(models.FlashcardDeck.created_at.desc()).all()
    res = []
    for d in decks:
        cards = db.query(models.Flashcard).filter(models.Flashcard.deck_id == d.id).all()
        res.append(schemas.FlashcardDeckResponse(
            id=d.id,
            title=d.title,
            total_cards=d.total_cards,
            cards=[
                schemas.FlashcardSchema(
                    id=c.id,
                    front_text=c.front_text,
                    back_text=c.back_text,
                    topic=c.topic
                ) for c in cards
            ]
        ))
    return res

@router.post("/review")
def record_review(req: schemas.FlashcardReviewRequest, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    card = db.query(models.Flashcard).filter(models.Flashcard.id == req.card_id).first()
    if not card:
        raise HTTPException(status_code=404, detail="Flashcard not found")

    review = models.FlashcardReview(
        id=f"rev_{uuid.uuid4().hex[:8]}",
        card_id=card.id,
        user_id=current_user.id,
        status=req.status
    )
    db.add(review)
    db.commit()
    return {"status": "success", "card_id": req.card_id, "review_status": req.status}
