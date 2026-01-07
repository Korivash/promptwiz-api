import pytest
from httpx import AsyncClient
from fastapi import FastAPI


@pytest.mark.asyncio
async def test_generate_prompts(app: FastAPI):
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post("/prompts/generate", json={"intent": "write a poem about a cat"})
        assert response.status_code == 200