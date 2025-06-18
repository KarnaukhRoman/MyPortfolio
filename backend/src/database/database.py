from motor.motor_asyncio import AsyncIOMotorClient
from src.config import settings

client = AsyncIOMotorClient(settings.MONGO_URL)
db = client.get_database(settings.MONGO_DB)  # назва БД
