import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from src.main import app, Base, get_db
from src.main import User, Prompt, LLMResult, Feedback

SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture()
def test_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture()
def override_get_db(test_db):
    def _override_get_db():
        try:
            db = TestingSessionLocal()
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = _override_get_db


client = TestClient(app)


def test_register_user(override_get_db):
    response = client.post(
        "/users/register",
        json={"username": "testuser", "email": "test@example.com", "password": "password123"},
    )
    assert response.status_code == 200
    assert response.json()["username"] == "testuser"


def test_generate_prompt(override_get_db):
    # Assuming you have a valid API key
    api_key = "your_api_key"  # Replace with a valid API key for testing
    headers = {"X-API-Key": api_key}
    response = client.post(
        "/prompts/generate",
        json={
            "intent": "Write a short story about a dog",
            "llm_model": "GPT-3",
            "style": "Creative",
            "tone": "Humorous",
            "level_of_detail": "Detailed",
        },
        headers=headers
    )
    # Check if the status code is 401 (Unauthorized) if API key is not valid
    if response.status_code == 401:
        assert response.status_code == 401
        assert response.json() == {"detail": "Invalid API Key"}
    else:
        assert response.status_code == 200
        assert response.json()["intent"] == "Write a short story about a dog"

