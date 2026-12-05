from fastapi import APIRouter, HTTPException, status
import requests

from core.config import settings
from features.assistant.deps import AssistantService
from features.assistant.schemas import PromptRequest, PromptResponse, ChatCreate, ChatResponse
from features.auth.deps import CurrentUser
from features.users.models import UserRole

router = APIRouter(
    prefix='/assistant',
    tags=['assistant']
)

url = 'https://api.groq.com/openai/v1/models'
headers = {
    'Authorization': f'Bearer {settings.groq_api_key}',
    'Content-Type': 'application/json'
}


@router.get('/models')
def get_models() -> list[dict]:
    response = requests.get(url, headers=headers)
    
    print(type(response))

    return response.json().get('data')


@router.post('/generate')
def generate(
        prompt: PromptRequest, 
        service: AssistantService
) -> PromptResponse:
    content = service.generate(prompt.content)

    return PromptResponse(content=content)


@router.get('/chats')
def get_chats(
        current_user: CurrentUser,
        service: AssistantService
) -> list[ChatResponse]:
    if current_user.role is not UserRole.ADMIN and current_user.role is not UserRole.TEACHER:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to list chats",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    chats = service.get_chats()

    return chats


@router.post('/chats')
def create_chat(
        schema: ChatCreate,
        current_user: CurrentUser,
        service: AssistantService 
) -> ChatResponse:
    if current_user.role is not UserRole.ADMIN and current_user.role is not UserRole.STUDENT:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You don't have permission to create chats",
            headers={'WWW-Authenticate': 'Bearer'}
        )

    chat = service.create_chat(current_user.id)

    return chat

