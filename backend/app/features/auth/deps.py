from typing import Annotated
import uuid

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from core.security import verify_access_token
from features.auth import service
from features.users.deps import UserService
from features.users.models import User

oauth2_scheme = OAuth2PasswordBearer(tokenUrl='/auth/login')


def get_auth_service(users: UserService) -> service.AuthService:
    return service.AuthService(users)


def get_current_user(
        token: Annotated[str, Depends(oauth2_scheme)],
        users: UserService
) -> User:
    user_id = verify_access_token(token)

    if user_id is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token",
            headers={'WWW-Authenticate': 'Bearer'}
        )
    
    user = users.get_user_by_id(uuid.UUID(user_id))

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    return user


AuthService = Annotated[service.AuthService, Depends(get_auth_service)]

CurrentUser = Annotated[User, Depends(get_current_user)]
