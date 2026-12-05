from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from core.config import settings
from db.session import get_session
from features.assistant.engines.groq import GroqEngine
from features.assistant import service


def get_assistant_service(session: Annotated[Session, Depends(get_session)]) -> service.AssistantService:
    engine = GroqEngine(api_key=settings.groq_api_key, model='openai/gpt-oss-120b', system_prompt='Keep your response relatively concise. No styles of text.') 

    return service.AssistantService(session, engine)


AssistantService = Annotated[service.AssistantService, Depends(get_assistant_service)]
