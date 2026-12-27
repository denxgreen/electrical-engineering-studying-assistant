import uuid

from sqlalchemy import ForeignKeyConstraint, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db.base import Base


class Topic(Base):
    __tablename__ = 'topics'
    __table_args__ = (
        ForeignKeyConstraint(['course_id'], ['courses.id'], ondelete='CASCADE', name='fk_topics_id'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str]
    content: Mapped[str]
    course_id: Mapped[int]

    course = relationship('Course', back_populates='topics')
