from fastapi import APIRouter, HTTPException, status

from features.auth.deps import CurrentUser
from features.courses.deps import CourseService
from features.courses.schemas import CourseCreate, CourseResponse
from features.users.models import UserRole

router = APIRouter(
    prefix='/courses',
    tags=['courses', 'topics']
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
