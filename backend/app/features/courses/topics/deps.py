from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from features.courses.topics import service
from db.session import get_session


def get_topic_service(session: Annotated[Session, Depends(get_session)]) -> service.TopicService:
    return service.TopicService(session=session)


TopicService = Annotated[service.TopicService, Depends(get_topic_service)]
