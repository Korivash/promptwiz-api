import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.environ.get("DATABASE_URL")
API_KEY_SALT = os.environ.get("API_KEY_SALT")
SECRET_KEY = os.environ.get("SECRET_KEY")