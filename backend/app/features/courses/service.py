import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from features.courses.models import Course, Topic


class CourseService:
    def __init__(self, session: Session):
        self._session = session
    
    def get_courses(self) -> list[Course]:
        result = self._session.execute(select(Course))

        courses = result.scalars().all()

        return list(courses)

    def get_topics(self) -> list[Topic]:
        result = self._session.execute(select(Topic))

        topics = result.scalars().all()

        return list(topics) 

    # -----> Courses operations<-----
    def create_course(self, id: int, title: str, description: str, teacher_id: uuid.UUID) -> Course:
        course = Course(id=id, title=title, description=description, teacher_id=teacher_id)

        self._session.add(course)
        self._session.commit()
        self._session.refresh(course)

        return course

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
    
    # -----> Topics operations <-----
    def create_topic(self, id: int, title: str, content: str, course_id: int) -> Topic:
        topic = Topic(id=id, title=title, content=content, course_id=course_id)

        self._session.add(topic)
        self._session.commit()
        self._session.refresh(topic)

        return topic

    def get_topic_by_id(self, id: int, course_id: int) -> Topic | None:
        result = self._session.execute(select(Topic).where(Topic.id == id, Topic.course_id == course_id))

        topic = result.scalars().first()

        return topic

    def update_topic(self, topic: Topic, update_data: dict) -> Topic:
        for field, value in update_data.items():
            setattr(topic, field, value)

        self._session.commit()
        self._session.refresh(topic)

        return topic

    def delete_topic(self, topic: Topic) -> None:
        self._session.delete(topic)
        self._session.commit()

