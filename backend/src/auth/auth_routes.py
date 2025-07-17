from fastapi import APIRouter, HTTPException, Form
from fastapi.security import HTTPBearer
from schemas.user import UserSignup

from auth.auth import auth_service
from database.database import db

# router = APIRouter(prefix="/api", tags=["Auth"])
router = APIRouter()
get_refresh_token = HTTPBearer()

@router.post("/signup", status_code=201)
async def signup(user: UserSignup):
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed_password = auth_service.get_password_hash(user.password)

    user_doc = {
        "email": user.email,
        "hashed_password": hashed_password,
        "is_active": True,
        "role": "user"
    }

    await db.users.insert_one(user_doc)
    return {"message": "User registered successfully"}

@router.post("/login")
async def login(email: str = Form(...), password: str = Form(...)):
    user = await db.users.find_one({"email": email})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    if not auth_service.verify_password(password, user["hashed_password"]):
        raise HTTPException(status_code=401, detail="Incorrect password")

    token = await auth_service.create_access_token({"sub": user["email"], "name": user["first_name"]})
    return {"access_token": token, "refresh_token":"YOUR_REFRESH_TOKEN", "token_type": "bearer"}
