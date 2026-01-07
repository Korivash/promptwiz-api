from pydantic import BaseModel
from typing import Optional
import uuid
from datetime import datetime

# Shared properties
class PromptBase(BaseModel):
    intent: str
    style: Optional[str] = None
    tone: Optional[str] = None
    level_of_detail: Optional[str] = None
    llm_model: str
    prompt_text: str

# Properties to receive via API on creation
class PromptCreate(PromptBase):
    pass

# Properties to receive via API on update
class PromptUpdate(PromptBase):
    pass

# Properties shared by models stored in DB
class PromptInDBBase(PromptBase):
    prompt_id: uuid.UUID
    created_at: datetime
    user_id: uuid.UUID

    class Config:
        orm_mode = True

# Properties to return to client
class Prompt(PromptInDBBase):
    pass

# Properties properties stored in DB
class PromptInDB(PromptInDBBase):
    pass