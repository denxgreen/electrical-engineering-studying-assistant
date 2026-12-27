from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from db.session import get_session
from features.courses import service
from features.courses.topics.deps import TopicService


def get_course_service(session: Annotated[Session, Depends(get_session)], topics: TopicService) -> service.CourseService:
    return service.CourseService(session=session, topics=topics)


CourseService = Annotated[service.CourseService, Depends(get_course_service)]
