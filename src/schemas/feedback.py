from pydantic import BaseModel
from typing import Optional
import uuid
from datetime import datetime

# Shared properties
class FeedbackBase(BaseModel):
    rating: int
    comment: Optional[str] = None

# Properties to receive via API on creation
class FeedbackCreate(FeedbackBase):
    result_id: uuid.UUID

# Properties to receive via API on update
class FeedbackUpdate(FeedbackBase):
    pass

# Properties shared by models stored in DB
class FeedbackInDBBase(FeedbackBase):
    feedback_id: uuid.UUID
    result_id: uuid.UUID
    user_id: uuid.UUID
    created_at: datetime

    class Config:
        orm_mode = True

# Properties to return to client
class Feedback(FeedbackInDBBase):
    pass

# Properties properties stored in DB
class FeedbackInDB(FeedbackInDBBase):
    pass