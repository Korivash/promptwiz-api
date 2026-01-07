from fastapi import FastAPI
from .api import prompts, llm_results, feedback, users, models
from .database import engine, Base


Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(prompts.router)
app.include_router(llm_results.router)
app.include_router(feedback.router)
app.include_router(users.router)
app.include_router(models.router)
