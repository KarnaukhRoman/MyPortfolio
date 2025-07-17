from fastapi import APIRouter, HTTPException
from database.database import db


router = APIRouter()


@router.get('/check', summary='Test MongoDB connection')
async def check_db_connection():
    try:
        # Спроба отримати назви колекцій
        await db.list_collection_names()
        return {
            "status": "success",
            "message": "MongoDB connection established",
            "database": db.name
        }
    except Exception as e:
        print(f"DB connection error: {str(e)}")
        raise HTTPException(
            status_code=503,  # Service Unavailable
            detail={
                "status": "error",
                "error_type": "database_connection_error",
                "message": "Could not connect to MongoDB",
                "details": str(e)
            }
        )
