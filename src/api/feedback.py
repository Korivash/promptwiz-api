from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/feedback", tags=["Feedback"])


@router.post("/", response_model=schemas.Feedback)
async def create_feedback(feedback: schemas.FeedbackCreate, db: Session = Depends(get_db)):
    db_feedback = models.Feedback(**feedback.dict(), user_id='550e8400-e29b-41d4-a716-446655440000')  # Replace with actual user ID
    db.add(db_feedback)
    db.commit()
    db.refresh(db_feedback)
    return db_feedback