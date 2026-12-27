from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError

from features.auth.deps import require_roles
from features.courses.deps import CourseService
from features.courses.schemas import CourseCreate, CourseResponse, CourseUpdate
from features.courses.topics.router import router as topics_router
from features.users.models import User, UserRole

router = APIRouter(
    prefix='/courses',
    tags=['courses']
)


@router.post('/')
def create_course(
        schema: CourseCreate,
        current_user: Annotated[User, Depends(require_roles(UserRole.TEACHER))],
        service: CourseService
) -> CourseResponse:
    try:
        course = service.create_course(id=schema.id, title=schema.title, description=schema.description, teacher_id=current_user.id)
    except IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail='A course with the id already exists'
        )

    return course


@router.get('/')
def get_courses(
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: CourseService
) -> list[CourseResponse]:
    if current_user.role == UserRole.TEACHER:
        courses = service.get_courses(teacher_id=current_user.id)
    else: 
        courses = service.get_courses()

    return courses


@router.get('/{course_id}')
def get_course_by_id(
        course_id: int,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: CourseService
) -> CourseResponse:
    course = service.get_course_by_id(course_id)

    if not course:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Course not found'
        )
    elif current_user.role == UserRole.TEACHER and course.teacher_id != current_user.id:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not allowed to read somebody else's courses"
        )

    return course


@router.patch('/{course_id}')
def update_course(
        course_id: int,
        schema: CourseUpdate,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: CourseService
) -> CourseResponse:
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

    updated_course = service.update_course(course=course, update_data=schema.model_dump(exclude_unset=True)) 

    return updated_course


@router.delete('/{course_id}')
def delete_course(
        course_id: int,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: CourseService
) -> None:
    course = service.get_course_by_id(course_id)

    if not course:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail='Course not found'
        )
    elif current_user.role == UserRole.TEACHER and course.teacher_id != current_user.id:
        raise HTTPException( 
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not allowed to delete somebody else's courses"
        )

    service.delete_course(course)


router.include_router(topics_router)
