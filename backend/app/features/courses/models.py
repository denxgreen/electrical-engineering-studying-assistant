import uuid

from sqlalchemy import ForeignKeyConstraint, UUID, Integer, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db.base import Base


class Course(Base):
    __tablename__ = 'courses'
    __table_args__ = (
        ForeignKeyConstraint(['teacher_id'], ['teachers.user_id'], ondelete='RESTRICT', name='fk_courses_id'),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String, unique=True)
    description: Mapped[str]
    teacher_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True))

    teacher = relationship('Teacher', back_populates='courses')
    topics = relationship('Topic', back_populates='course')
