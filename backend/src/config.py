import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    MONGO_USER = os.getenv("DB_USER_ATLAS")
    MONGO_PASS = os.getenv("DB_PASSWORD_ATLAS")
    MONGO_HOST = os.getenv("DB_CLUSTER")
    MONGO_DB = os.getenv("DB_NAME")
    MONGO_APP_NAME = os.getenv("DB_APP_NAME")

    MONGO_URL = (
        f"mongodb+srv://{MONGO_USER}:{MONGO_PASS}@{MONGO_HOST}/"
        f"{MONGO_DB}?retryWrites=true&w=majority&appName={MONGO_APP_NAME}"
    )

    DEBUG = os.getenv("DEBUG", "False") == "True"
    HTTP_HOST = os.getenv("HTTP_HOST", "localhost")
    HTTP_PORT = int(os.getenv("HTTP_PORT", 8000))
    SECRET_KEY = "Greta"


settings = Settings()

