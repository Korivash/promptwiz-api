from fastapi import APIRouter

router = APIRouter(prefix="/models", tags=["Models"])


@router.get("/")
async def list_models():
    # TODO: Implement logic to retrieve supported LLM models
    return ["gpt-3.5-turbo", "gpt-4", "llama-2"]