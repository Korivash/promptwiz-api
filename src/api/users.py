from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import models, schemas
from ..database import get_db
from ..security import hash_password, verify_password
from fastapi.security import OAuth2PasswordRequestForm
from ..services.user_service import create_user, get_user_by_username

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/register", response_model=schemas.User)
async def register_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    return create_user(db=db, user=user)


@router.post("/login")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = get_user_by_username(db, form_data.username)
    if not user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Incorrect username or password")

    if not verify_password(form_data.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Incorrect username or password")

    # TODO: Implement token generation (JWT or similar)
    return {"access_token": user.username, "token_type": "bearer"}


@router.get("/me", response_model=schemas.User)
async def get_current_user(db: Session = Depends(get_db)):  # TODO: Implement dependency to get the current user from token
    # For now, return a hardcoded user
    user = db.query(models.User).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    return user