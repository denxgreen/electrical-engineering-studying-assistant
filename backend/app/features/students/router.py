from typing import Annotated
import uuid

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError

from features.auth.deps import CurrentUser, require_roles
from features.students.deps import StudentService
from features.students.schemas import StudentCreate, StudentResponse, StudentUpdate
from features.users.models import User, UserRole

router = APIRouter(
    prefix='/students',
    tags=['students']
)


@router.get('/')
def get_students(
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN))],
        service: StudentService
) -> list[StudentResponse]:
    students = service.get_students()

    return students


@router.post('/')
def create_student(
        schema: StudentCreate,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: StudentService
) -> StudentResponse:
    try:
        student = service.create_student(email=schema.email, password=schema.password, year_of_study=schema.year_of_study)
    except IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="A student with the email already exists"
        )

    return student


@router.get('/{student_id}')
def get_student_by_id(
        student_id: uuid.UUID,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: StudentService
) -> StudentResponse:
    student = service.get_student_by_id(id=student_id)

    if not student:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )

    return student


@router.patch('/{student_id}')
def update_student(
        student_id: uuid.UUID,
        schema: StudentUpdate,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: StudentService
) -> StudentResponse:
    student = service.get_student_by_id(id=student_id)

    if not student:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )

    updated_student = service.update_student(student=student, update_data=schema.model_dump(exclude_unset=True))

    return updated_student


@router.delete('/{student_id}')
def delete_student(
        student_id: uuid.UUID,
        current_user: Annotated[User, Depends(require_roles(UserRole.ADMIN, UserRole.TEACHER))],
        service: StudentService
) -> None:
    student = service.get_student_by_id(id=student_id)

    if not student:
        raise HTTPException( 
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Student not found"
        )
    
    service.delete_student(student)
