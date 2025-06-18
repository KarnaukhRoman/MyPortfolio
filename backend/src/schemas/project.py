from pydantic import BaseModel, Field, HttpUrl, BeforeValidator
from typing import List, Optional, Annotated

PyObjectId = Annotated[str, BeforeValidator(str)]


class TechItem(BaseModel):
    name: str
    purpose: str


class Complexity(BaseModel):
    level: int  # Наприклад, 1–5
    reasons: Optional[List[str]] = []


class Project(BaseModel):
    id: Optional[PyObjectId] = Field(alias="_id")
    title: str
    description: str
    tags: List[str]
    tech: List[TechItem]
    complexity: Complexity
    main_image: str
    images: List[str]
    github: Optional[HttpUrl]
    demo: Optional[HttpUrl]

    class Config:
        populate_by_name = True
