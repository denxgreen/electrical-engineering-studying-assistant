# imports all models for alembic
from db.base import Base
from features.assistant.models import Chat, Message
from features.courses.models import Course, Topic
from features.students.models import Student
from features.teachers.models import Teacher
from features.users.models import User
