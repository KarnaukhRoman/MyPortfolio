from fastapi import APIRouter, HTTPException
from src.database.database import db
from src.schemas.about import AboutMe


router = APIRouter()


@router.get('/api/check', summary='Test MongoDB connection', tags=['Diagnostic'])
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

@router.get('/api/about', response_model=AboutMe, summary='Get info About Me')
async def about():
    result = await db.about.find_one()
    if not result:
        raise HTTPException(status_code=404, detail="About data not found")
    result.pop("_id", None)  # 💥 видаляємо _id перед поверненням
    return result