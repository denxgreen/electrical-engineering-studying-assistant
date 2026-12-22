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


class TopicBase(BaseModel):
    id: int
    title: str
    content: str


class TopicCreate(TopicBase):
    pass


class TopicResponse(TopicBase):
    model_config = ConfigDict(from_attributes=True)


class TopicUpdate(BaseModel):
    title: str | None = Field(default=None)
    content: str | None = Field(default=None)

