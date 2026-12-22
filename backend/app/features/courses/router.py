from fastapi import APIRouter, HTTPException, status

from features.auth.deps import CurrentUser
from features.courses.deps import CourseService
from features.courses.models import Course, Topic
from features.courses.schemas import CourseCreate, CourseResponse, CourseUpdate, TopicCreate, TopicResponse
from features.users.models import UserRole

router = APIRouter(
    prefix='/courses',
    tags=['courses']
)


@router.get('/')
def get_courses(
        current_user: CurrentUser,
        service: CourseService
) -> list[CourseResponse]:
    courses = service.get_courses()

    return courses


@router.post('/')
def create_course(
        schema: CourseCreate,
        current_user: CurrentUser,
        service: CourseService
) -> CourseResponse:
    if current_user.role is not UserRole.TEACHER:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to create courses",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    course = service.create_course(id=schema.id, title=schema.title, description=schema.description, teacher_id=current_user.id)

    return course


@router.get('/{course_id}')
def get_course_by_id(
        course_id: int,
        current_user: CurrentUser,
        service: CourseService
) -> CourseResponse:
    if current_user.role is not UserRole.TEACHER:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to read courses",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    course = service.get_course_by_id(course_id)

    if not course:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    return course


@router.patch('/{course_id}')
def update_course(
        course_id: int,
        schema: CourseUpdate,
        current_user: CurrentUser,
        service: CourseService
) -> CourseResponse:
    if current_user.role is not UserRole.TEACHER:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to update courses",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    course = service.get_course_by_id(course_id)

    if not course:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    updated_course = service.update_course(course=course, update_data=schema.model_dump(exclude_unset=True)) 

    return updated_course


@router.delete('/{course_id}')
def delete_course(
        course_id: int,
        current_user: CurrentUser,
        service: CourseService
) -> None:
    if current_user.role is not UserRole.TEACHER:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to delete courses",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    course = service.get_course_by_id(course_id)

    if not course:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Course not found",
            headers={'WWW-Authenticate': 'Bearer'}
        )
    elif course.teacher_id != current_user.id:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to delete somebody else's courses",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    service.delete_course(course)


@router.post('/{course_id}/topics')
def create_topic(
        course_id: int,
        schema: TopicCreate,
        current_user: CurrentUser,
        service: CourseService
) -> TopicResponse:
    if current_user.role is not UserRole.TEACHER:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to create topics",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    topic = service.create_topic(id=schema.id, title=schema.title, content=schema.content, course_id=course_id)

    return topic


@router.get('/{course_id}/topics/{topic_id}')
def get_topic_by_id(
        course_id: int,
        topic_id: int,
        current_user: CurrentUser,
        service: CourseService
) -> TopicResponse:
    if current_user.role is not UserRole.TEACHER:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to read topics",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    topic = service.get_topic_by_id(topic_id, course_id)

    if not topic:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Topic not found",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    return topic
