import uuid

from pydantic import BaseModel, ConfigDict


class CourseBase(BaseModel):
    id: int
    title: str
    description: str


class CourseCreate(CourseBase):
    model_config = ConfigDict(from_attributes=True)


class CourseResponse(CourseBase):
    model_config = ConfigDict(from_attributes=True)

    teacher_id: uuid.UUID


class TopicBase(BaseModel):
    id: int
    title: str
    content: str
    course_id: int


class TopicCreate(TopicBase):
    model_config = ConfigDict(from_attributes=True)


class TopicResponse(TopicBase):
    model_config = ConfigDict(from_attributes=True)

