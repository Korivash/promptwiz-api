from sqlalchemy.orm import Session
from .. import models, schemas
from ..security import hash_password
import uuid


def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = hash_password(user.password)
    api_key = str(uuid.uuid4())
    db_user = models.User(username=user.username, email=user.email, password_hash=hashed_password, api_key=api_key)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user_by_username(db: Session, username: str):
    return db.query(models.User).filter(models.User.username == username).first()