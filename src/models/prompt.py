from sqlalchemy import Column, String, Integer, Float, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from . import Base
import uuid


class Prompt(Base):
    __tablename__ = "prompts"

    prompt_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    style = Column(String, nullable=True)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    llm_model = Column(String)
    prompt_text = Column(Text)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.user_id"))
    tone = Column(String, nullable=True)
    level_of_detail = Column(String, nullable=True)
    intent = Column(String)

    user = relationship("User", back_populates="prompts")
    llm_results = relationship("LLMResult", back_populates="prompt")


