from datetime import datetime, UTC
import uuid

from sqlalchemy import Boolean, DateTime, ForeignKey, UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from db.base import Base


class Chat(Base):
    __tablename__ = 'chats'

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    student_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey('students.user_id', ondelete='CASCADE'))

    student = relationship('Student', back_populates='chats')
    messages = relationship('Message', back_populates='chat')


class Message(Base):
    __tablename__ = 'messages'

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    content: Mapped[str]
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=lambda: datetime.now(UTC))
    ai_generated: Mapped[bool] = mapped_column(Boolean, default=False) 
    chat_id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), ForeignKey('chats.id', ondelete='CASCADE'))

    chat = relationship('Chat', back_populates='messages') 
