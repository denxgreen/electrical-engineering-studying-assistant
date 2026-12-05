from sqlalchemy import select
from sqlalchemy.orm import Session

from features.teachers.models import Teacher
from features.users.models import UserRole
from features.users.service import UserService


class TeacherService:
    def __init__(self, session: Session, users: UserService):
        self._session = session
        self._users = users

    def get_teachers(self) -> list[Teacher]:
        result = self._session.execute(select(Teacher))

        teachers = result.scalars().all()  

        return list(teachers)

    def create_teacher(self, email: str, password: str, title: str) -> Teacher:
        user = self._users.create_user(email, password, UserRole.TEACHER)
        
        teacher = Teacher(title=title, user=user)

        self._session.add(teacher)
        self._session.commit()
        self._session.refresh(teacher)

        return teacher 
