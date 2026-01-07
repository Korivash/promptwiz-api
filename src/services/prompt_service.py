# src/services/prompt_service.py
from sqlalchemy.orm import Session
from .. import models, schemas


def create_prompt(db: Session, prompt: schemas.PromptCreate, user_id: str):
    db_prompt = models.Prompt(**prompt.dict(), user_id=user_id)
    db.add(db_prompt)
    db.commit()
    db.refresh(db_prompt)
    return db_prompt


def get_prompt(db: Session, prompt_id: str):
    return db.query(models.Prompt).filter(models.Prompt.prompt_id == prompt_id).first()