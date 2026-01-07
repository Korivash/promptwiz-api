from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/llm_results", tags=["LLM Results"])


@router.post("/", response_model=schemas.LLMResult)
async def create_llm_result(llm_result: schemas.LLMResultCreate, db: Session = Depends(get_db)):
    db_llm_result = models.LLMResult(**llm_result.dict(), user_id='550e8400-e29b-41d4-a716-446655440000')  # Replace with actual user ID
    db.add(db_llm_result)
    db.commit()
    db.refresh(db_llm_result)
    return db_llm_result