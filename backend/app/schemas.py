from datetime import datetime

from pydantic import BaseModel


class PromptCreate(BaseModel):
    title: str
    content: str = ""


class PromptUpdate(BaseModel):
    title: str | None = None
    content: str | None = None


class PromptRead(BaseModel):
    id: int
    title: str
    content: str
    token_count: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}
