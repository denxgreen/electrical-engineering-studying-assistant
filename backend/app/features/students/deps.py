from typing import Annotated

from fastapi import Depends
from sqlalchemy.orm import Session

from db.session import get_session
from features.students import service
from features.users.deps import UserService


def get_student_service(session: Annotated[Session, Depends(get_session)], users: UserService) -> service.StudentService:
    return service.StudentService(session, users) 


StudentService = Annotated[service.StudentService, Depends(get_student_service)]
