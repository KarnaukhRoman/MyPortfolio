import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import uvicorn

from config import settings
from routes.check_routes import router as check_routes
from routes.about_routes import router as about_routes
from routes.project_routes import router as project_routers
from auth.auth_routes import router as user_routes

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # заміни на адресу свого фронтенду
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(user_routes, prefix='/api', tags=['Authentication'])
app.include_router(about_routes, prefix='/api', tags=['About Me'])
app.include_router(project_routers, prefix='/api', tags=['Projects'])
app.include_router(check_routes, prefix='/api', tags=['Diagnostic'])


if __name__ == "__main__":
    # uvicorn.run("main:app", host=settings.HTTP_HOST, port=settings.HTTP_PORT, reload=True) #For local development
    uvicorn.run("main:app", host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))