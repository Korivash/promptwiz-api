from sqlalchemy import Column, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from . import Base
import uuid


class LLMResult(Base):
    __tablename__ = "llm_results"

    result_id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    prompt_id = Column(UUID(as_uuid=True), ForeignKey("prompts.prompt_id"))
    quality_score = Column(Float, nullable=True)
    output_text = Column(Text)
    latency = Column(Float)
    llm_model = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    prompt = relationship("Prompt", back_populates="llm_results")
    feedback = relationship("Feedback", back_populates="llm_result")