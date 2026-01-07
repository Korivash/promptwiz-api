from pydantic import BaseModel
from typing import Optional
import uuid
from datetime import datetime

# Shared properties
class UserBase(BaseModel):
    username: str
    email: str

# Properties to receive via API on creation
class UserCreate(UserBase):
    password: str

# Properties to receive via API on update
class UserUpdate(UserBase):
    pass

# Properties shared by models stored in DB
class UserInDBBase(UserBase):
    user_id: uuid.UUID
    api_key: str
    created_at: datetime

    class Config:
        orm_mode = True

# Properties to return to client
class User(UserInDBBase):
    pass

# Properties properties stored in DB
class UserInDB(UserInDBBase):
    password_hash: str