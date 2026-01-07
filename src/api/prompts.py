from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/prompts", tags=["Prompts"])


@router.post("/generate", response_model=List[schemas.Prompt])
async def generate_prompts(intent: str, style: str | None = None, tone: str | None = None, level_of_detail: str | None = None, llm_model: str = "gpt-3.5-turbo", db: Session = Depends(get_db)):
    # TODO: Implement prompt generation logic using LLM service
    # This is a placeholder implementation
    prompts = []
    for i in range(3):
        prompt = models.Prompt(intent=intent, style=style, tone=tone, level_of_detail=level_of_detail, llm_model=llm_model, prompt_text=f"Generated prompt {i+1} for intent: {intent}", user_id='550e8400-e29b-41d4-a716-446655440000') # Replace with actual user ID
        db.add(prompt)
        db.commit()
        db.refresh(prompt)
        prompts.append(prompt)
    return prompts


@router.get("/{prompt_id}", response_model=schemas.Prompt)
async def get_prompt(prompt_id: str, db: Session = Depends(get_db)):
    prompt = db.query(models.Prompt).filter(models.Prompt.prompt_id == prompt_id).first()
    if not prompt:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Prompt not found")
    return prompt