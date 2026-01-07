import pytest
from httpx import AsyncClient
from fastapi import FastAPI


@pytest.mark.asyncio
async def test_create_llm_result(app: FastAPI):
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post("/llm_results/", json={"prompt_id": "550e8400-e29b-41d4-a716-446655440000", "output_text": "This is a test output", "latency": 0.5, "llm_model": "gpt-3.5-turbo"})
        assert response.status_code == 200