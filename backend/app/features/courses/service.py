import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from features.courses.models import Course


class CourseService:
    def __init__(self, session: Session):
        self._session = session
    
    def get_courses(self) -> list[Course]:
        result = self._session.execute(select(Course))

        courses = result.scalars().all()

        return list(courses)
    
    def create_course(
            self, 
            id: int, 
            title: str, 
            description: str, 
            teacher_id: uuid.UUID
    ) -> Course:
        course = Course(id=id, title=title, description=description, teacher_id=teacher_id)

        self._session.add(course)
        self._session.commit()
        self._session.refresh(course)

        return course


