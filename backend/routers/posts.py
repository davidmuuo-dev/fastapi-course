from typing import Annotated  # noqa: EXE002

import models
from auth import currentUser
from config import settings
from database import get_db
from fastapi import APIRouter, Depends, HTTPException, Query, status
from schemas import PaginatedPostsResponse, PostCreate, PostResponse, PostUpdate
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

router = APIRouter()


# --------------------------------
# Getting home / posts endpoint
# -------------------------------
@router.get("", response_model=PaginatedPostsResponse)
@router.get("/", response_model=PaginatedPostsResponse)
async def home_page(
    db: Annotated[AsyncSession, Depends(get_db)],
    skip: Annotated[int, Query(ge=0)] = 0,
    limit: Annotated[int, Query(ge=1, le=100)] = settings.posts_per_page,
):
    count_result = await db.execute(select(func.count()).select_from(models.Post))
    total = count_result.scalar() or 0
    result = await db.execute(
        select(models.Post)
        .options(selectinload(models.Post.author))
        .order_by(models.Post.date_posted.desc())
        .offset(skip)
        .limit(limit)
    )
    posts = result.scalars().all()
    has_more = skip + len(posts) < total
    return PaginatedPostsResponse(
        posts=[PostResponse.model_validate(post) for post in posts],
        total=total,
        skip=skip,
        limit=limit,
        has_more=has_more,
    )


# --------------------------------------
# Getting  current user posts alone.
# --------------------------------------
@router.get("/myPosts", response_model=PaginatedPostsResponse)
async def get_current_user_posts(
    db: Annotated[AsyncSession, Depends(get_db)],
    current_user:currentUser,
    skip: Annotated[int, Query(ge=0)] = 0,
    limit: Annotated[int, Query(ge=1, le=30)] = settings.posts_per_page,
):
    count_result = await db.execute(
        select(func.count())
        .select_from(models.Post)
        .where(models.Post.user_id == current_user.id)
    )
    total = count_result.scalar() or 0
    result = await db.execute(
        select(models.Post)
        .options(selectinload(models.Post.author))
        .where(models.Post.user_id == current_user.id)
        .order_by(models.Post.date_posted.desc())
        .offset(skip)
        .limit(limit)
    )
    my_posts = result.scalars().all()
    has_more = skip + len(my_posts) < total
    return PaginatedPostsResponse(
        posts=[PostResponse.model_validate(post) for post in my_posts],
        total=total,
        skip=skip,
        limit=limit,
        has_more=has_more,
    )


# --------------------------------
# Getting single post endpoint
# -------------------------------
@router.get("/{post_id}", response_model=PostResponse)
async def get_post(post_id: int, db: Annotated[AsyncSession, Depends(get_db)]):
    result = await db.execute(
        select(models.Post)
        .options(selectinload(models.Post.author))
        .where(models.Post.id == post_id)
    )
    post = result.scalars().first()
    if post:
        return post
    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Post not Found")


# --------------------------------
# Creating  posts endpoint
# -------------------------------
@router.post("", response_model=PostResponse, status_code=status.HTTP_201_CREATED)
async def create_post(
    post: PostCreate,
    current_user: currentUser,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    new_post = models.Post(
        title=post.title.capitalize(),
        content=post.content.capitalize(),
        user_id=current_user.id,
    )
    db.add(new_post)
    await db.commit()
    await db.refresh(new_post)
    result = await db.execute(
        select(models.Post)
        .options(selectinload(models.Post.author))
        .where(models.Post.id == new_post.id)
    )

    new_post = result.scalars().first()
    return new_post


# --------------------------------
# Fully Updating  posts endpoint
# -------------------------------
@router.put("/{post_id}", response_model=PostResponse)
async def full_post_update(
    post_id: int,
    post_data: PostCreate,
    current_user: currentUser,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    result = await db.execute(
        select(models.Post)
        .options(selectinload(models.Post.author))
        .where(models.Post.id == post_id)
    )
    post = result.scalars().first()
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Post not Found"
        )

    if post.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to update this post.",
        )
    post.title = post_data.title
    post.content = post_data.content
    await db.commit()
    await db.refresh(post)
    return post


# --------------------------------
# partially Updating  posts endpoint
# -------------------------------
@router.patch("/{post_id}", response_model=PostResponse)
async def partial_post_update(
    post_id: int,
    post_data: PostUpdate,
    current_user: currentUser,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    result = await db.execute(
        select(models.Post)
        .options(selectinload(models.Post.author))
        .where(models.Post.id == post_id)
    )
    post = result.scalars().first()
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Post not Found"
        )

    if post.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to update this post.",
        )

    update_data = post_data.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(post, field, value)

    await db.commit()
    await db.refresh(post)
    return post


# --------------------------------
# Deleting  posts endpoint
# -------------------------------
@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_post(
    post_id: int,
    current_user: currentUser,
    db: Annotated[AsyncSession, Depends(get_db)],
):
    result = await db.execute(select(models.Post).where(models.Post.id == post_id))
    post = result.scalars().first()
    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Post not found"
        )
    if post.user_id != current_user.id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not authorized to delete this post.",
        )
    await db.delete(post)
    await db.commit()
