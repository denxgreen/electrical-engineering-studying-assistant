import uuid

from pydantic import BaseModel, ConfigDict, Field


class PromptBase(BaseModel):
    content: str = Field(min_length=1, max_length=10000)


class PromptRequest(PromptBase):
    model_config = ConfigDict(from_attributes=True)
        

class PromptResponse(PromptBase):
    model_config = ConfigDict(from_attributes=True)


class ChatBase(BaseModel):
    pass


class ChatCreate(ChatBase):
    model_config = ConfigDict(from_attributes=True)


class ChatResponse(ChatBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: uuid.UUID
    student_id: uuid.UUID
