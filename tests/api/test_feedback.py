import pytest
from httpx import AsyncClient
from fastapi import FastAPI


@pytest.mark.asyncio
async def test_create_feedback(app: FastAPI):
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post("/feedback/", json={"result_id": "550e8400-e29b-41d4-a716-446655440000", "rating": 5})
        assert response.status_code == 200