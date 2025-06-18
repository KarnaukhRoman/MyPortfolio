from pydantic import BaseModel, Field, BeforeValidator
from typing import List, Optional, Annotated

PyObjectId = Annotated[str, BeforeValidator(str)]


class AboutMeInfo(BaseModel):
    name: str
    profession: str
    summary: str

class Categories(BaseModel):
    biography: Optional[str]
    education: List[dict] = []
    experience: List[dict] = []
    skills: List[dict] = []


class Education(BaseModel):
    place: str
    years: str
    degree: str
    specialty: str

class Experience(BaseModel):
    company: str
    role: str
    years: str
    description: List[str]

class Skill(BaseModel):
    technology: str
    description: str
    level: int
    category: str
    icon: Optional[str] = None

class AboutMe(BaseModel):
    # id: Optional[PyObjectId] = Field(alias="_id")
    about_me: AboutMeInfo
    categories: Categories


    class Config:
        populate_by_name = True
