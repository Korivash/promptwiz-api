from pydantic import BaseModel
from typing import Optional
import uuid
from datetime import datetime

# Shared properties
class LLMResultBase(BaseModel):
    quality_score: Optional[float] = None
    output_text: str
    latency: float
    llm_model: str

# Properties to receive via API on creation
class LLMResultCreate(LLMResultBase):
    prompt_id: uuid.UUID

# Properties to receive via API on update
class LLMResultUpdate(LLMResultBase):
    pass

# Properties shared by models stored in DB
class LLMResultInDBBase(LLMResultBase):
    result_id: uuid.UUID
    prompt_id: uuid.UUID
    created_at: datetime

    class Config:
        orm_mode = True

# Properties to return to client
class LLMResult(LLMResultInDBBase):
    pass

# Properties properties stored in DB
class LLMResultInDB(LLMResultInDBBase):
    pass