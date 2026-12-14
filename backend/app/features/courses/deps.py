from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from db.session import get_session
from features.courses import service


def get_course_service(session: Annotated[Session, Depends(get_session)]) -> service.CourseService:
    return service.CourseService(session=session)


CourseService = Annotated[service.CourseService, Depends(get_course_service)]
