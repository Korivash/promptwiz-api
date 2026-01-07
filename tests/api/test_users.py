import pytest
from httpx import AsyncClient
from fastapi import FastAPI


@pytest.mark.asyncio
async def test_register_user(app: FastAPI):
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.post("/users/register", json={"username": "testuser", "email": "test@example.com", "password": "password123"})
        assert response.status_code == 200