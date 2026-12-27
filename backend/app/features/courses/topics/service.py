import uuid

from sqlalchemy import select
from sqlalchemy.orm import Session

from features.courses.topics.models import Topic


class TopicService:
    def __init__(self, session: Session):
        self._session = session
    
    def create_topic(self, id: int, title: str, content: str, course_id: int) -> Topic:
        topic = Topic(id=id, title=title, content=content, course_id=course_id)

        self._session.add(topic)
        self._session.commit()
        self._session.refresh(topic)

        return topic

    def get_topics(self, course_id: int) -> list[Topic]:
        result = self._session.execute(select(Topic).where(Topic.course_id == course_id))

        topics = result.scalars().all()

        return list(topics) 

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

