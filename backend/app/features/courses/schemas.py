import uuid

from pydantic import BaseModel, ConfigDict, Field


class CourseBase(BaseModel):
    id: int
    title: str
    description: str


class CourseCreate(CourseBase):
    pass


class CourseResponse(CourseBase):
    model_config = ConfigDict(from_attributes=True)

    teacher_id: uuid.UUID


class CourseUpdate(BaseModel):
    title: str | None = Field(default=None)
    description: str | None = Field(default=None)
