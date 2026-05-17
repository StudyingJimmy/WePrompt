import tiktoken
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models import Prompt
from app.schemas import PromptCreate, PromptRead, PromptUpdate

router = APIRouter(prefix="/api/prompts", tags=["prompts"])
encoder = tiktoken.get_encoding("cl100k_base")


def count_tokens(text: str) -> int:
    return len(encoder.encode(text))


@router.post("", response_model=PromptRead, status_code=201)
async def create_prompt(body: PromptCreate, db: AsyncSession = Depends(get_db)):
    prompt = Prompt(
        title=body.title,
        content=body.content,
        token_count=count_tokens(body.content),
    )
    db.add(prompt)
    await db.commit()
    await db.refresh(prompt)
    return prompt


@router.get("", response_model=list[PromptRead])
async def list_prompts(db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Prompt).order_by(Prompt.updated_at.desc())
    )
    return result.scalars().all()


@router.get("/{prompt_id}", response_model=PromptRead)
async def get_prompt(prompt_id: int, db: AsyncSession = Depends(get_db)):
    prompt = await db.get(Prompt, prompt_id)
    if not prompt:
        raise HTTPException(status_code=404, detail="Prompt not found")
    return prompt


@router.put("/{prompt_id}", response_model=PromptRead)
async def update_prompt(
    prompt_id: int, body: PromptUpdate, db: AsyncSession = Depends(get_db)
):
    prompt = await db.get(Prompt, prompt_id)
    if not prompt:
        raise HTTPException(status_code=404, detail="Prompt not found")

    if body.title is not None:
        prompt.title = body.title
    if body.content is not None:
        prompt.content = body.content
        prompt.token_count = count_tokens(body.content)

    await db.commit()
    await db.refresh(prompt)
    return prompt


@router.delete("/{prompt_id}", status_code=204)
async def delete_prompt(prompt_id: int, db: AsyncSession = Depends(get_db)):
    prompt = await db.get(Prompt, prompt_id)
    if not prompt:
        raise HTTPException(status_code=404, detail="Prompt not found")
    await db.delete(prompt)
    await db.commit()
