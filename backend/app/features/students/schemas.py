import uuid

from pydantic import BaseModel, ConfigDict, Field

from features.users.schemas import UserBase, UserUpdate


class StudentBase(UserBase):
    year_of_study: int


class StudentCreate(StudentBase):
    password: str


class StudentResponse(StudentBase):
    model_config = ConfigDict(from_attributes=True)

    user_id: uuid.UUID


class StudentUpdate(UserUpdate):
    year_of_study: int | None = Field(default=None)

