import pytest
from httpx import AsyncClient
from fastapi import FastAPI


@pytest.mark.asyncio
async def test_list_models(app: FastAPI):
    async with AsyncClient(app=app, base_url="http://test") as client:
        response = await client.get("/models/")
        assert response.status_code == 200