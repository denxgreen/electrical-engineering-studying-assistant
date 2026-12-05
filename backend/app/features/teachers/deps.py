from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from db.session import get_session
from features.teachers import service
from features.users.deps import UserService


def get_teacher_service(session: Annotated[Session, Depends(get_session)], users: UserService) -> service.TeacherService:
    return service.TeacherService(session, users) 


TeacherService = Annotated[service.TeacherService, Depends(get_teacher_service)]
