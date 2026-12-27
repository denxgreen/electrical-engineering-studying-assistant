from pydantic import BaseModel, ConfigDict, Field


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
