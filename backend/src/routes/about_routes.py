from fastapi import APIRouter, HTTPException
from database.database import db
from schemas.about import AboutMe


router = APIRouter()


@router.get('/about', response_model=AboutMe, summary='Get info About Me')
async def about():
    result = await db.about.find_one()
    if not result:
        raise HTTPException(status_code=404, detail="About data not found")
    result.pop("_id", None)  # 💥 видаляємо _id перед поверненням
    return result