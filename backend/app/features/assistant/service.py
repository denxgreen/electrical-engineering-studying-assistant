import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from features.assistant.engines.base import BaseEngine
from features.assistant.models import Chat


class AssistantService:
    def __init__(self, session: Session, engine: BaseEngine):
        self._session = session
        self.engine = engine

    def generate(self, prompt: str) -> str:
        content = self.engine.generate(prompt)

        return content

    def get_chats(self) -> list[Chat]:
        result = self._session.execute(select(Chat))

        chats = result.scalars().all()  

        return list(chats)

    def create_chat(self, student_id: uuid.UUID) -> Chat:
        chat = Chat(student_id=student_id)
        
        self._session.add(chat)
        self._session.commit()
        self._session.refresh(chat)

        return chat
