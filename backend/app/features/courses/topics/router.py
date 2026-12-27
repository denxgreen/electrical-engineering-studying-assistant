from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError

from features.auth.deps import require_roles
from features.courses.deps import CourseService
from features.courses.topics.deps import TopicService
from features.courses.topics.models import Topic
from features.courses.topics.schemas import TopicCreate, TopicResponse
from features.users.models import User, UserRole

router = APIRouter(
    prefix='/{course_id}/topics'
)


@router.post('/')
def create_topic(
        course_id: int,
        schema: TopicCreate,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: CourseService 
) -> TopicResponse:
    course = service.get_course_by_id(course_id)

    if not course:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Course not found'
        )
    elif current_user.role == UserRole.TEACHER and course.teacher_id != current_user.id:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not allowed to edit somebody else's courses"
        )
    
    try:
        topic = service.topics.create_topic(id=schema.id, title=schema.title, content=schema.content, course_id=course_id)
    except IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail='A topic with the id or the title already exists'
        )

    return topic


@router.get('/')
def get_topics(
        course_id: int,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: TopicService
) -> list[TopicResponse]:
    topics = service.get_topics(course_id)

    if not topics:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Course not found'
        )

    return topics


@router.get('/{topic_id}')
def get_topic_by_id(
        course_id: int,
        topic_id: int,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: TopicService
) -> TopicResponse:
    topic = service.get_topic_by_id(topic_id, course_id)

    if not topic:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Topic not found'
        )

    return topic
