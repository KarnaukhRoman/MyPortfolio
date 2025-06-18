from fastapi import APIRouter
from src.database.database import db
from src.schemas.project import Project


router = APIRouter()

@router.get('/projects', response_model=list[Project], tags=['Projects'])
async def projects():
    projects = []
    async for project in db.projects.find():
        # project.pop("_id", None)# Асинхронний ітератор для всіх документів
        projects.append(project)
    return projects