from sqlalchemy import select
from sqlalchemy.orm import Session

from features.students.models import Student
from features.users.models import UserRole
from features.users.service import UserService


class StudentService:
    def __init__(self, session: Session, users: UserService):
        self._session = session
        self._users = users

    def get_students(self) -> list[Student]:
        result = self._session.execute(select(Student))

        students = result.scalars().all()  

        return list(students)

    def create_student(self, email: str, password: str, year_of_study: int) -> Student:
        user = self._users.create_user(email, password, UserRole.STUDENT)
        
        student = Student(year_of_study=year_of_study, user=user)

        self._session.add(student)
        self._session.commit()
        self._session.refresh(student)

        return student 
