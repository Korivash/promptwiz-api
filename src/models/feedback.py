from sqlalchemy import Column, Integer, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from . import Base
import uuid


class Feedback(Base):
    __tablename__ = "feedback"

    feedback_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    result_id = Column(UUID(as_uuid=True), ForeignKey("llm_results.result_id"))
    rating = Column(Integer)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.user_id"))
    comment = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    llm_result = relationship("LLMResult", back_populates="feedback")
    user = relationship("User", back_populates="feedback")