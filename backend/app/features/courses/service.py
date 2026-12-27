import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from features.courses.models import Course
from features.courses.topics.service import TopicService


class CourseService:
    def __init__(self, session: Session, topics: TopicService):
        self._session = session
        self.topics = topics 
    
    def create_course(self, id: int, title: str, description: str, teacher_id: uuid.UUID) -> Course:
        course = Course(id=id, title=title, description=description, teacher_id=teacher_id)

        self._session.add(course)
        self._session.commit()
        self._session.refresh(course)

        return course

    def get_courses(self, teacher_id: uuid.UUID | None = None) -> list[Course]:
        if teacher_id:
            result = self._session.execute(select(Course).where(Course.teacher_id == teacher_id))
        else:
            result = self._session.execute(select(Course))

        courses = result.scalars().all()

        return list(courses)

    def get_course_by_id(self, id: int) -> Course | None:
        result = self._session.execute(select(Course).where(Course.id == id))

        course = result.scalars().first()

        return course

    def update_course(self, course: Course, update_data: dict) -> Course:
        for field, value in update_data.items():
            setattr(course, field, value)

        self._session.commit()
        self._session.refresh(course)

        return course

    def delete_course(self, course: Course) -> None:
        self._session.delete(course)
        self._session.commit()
