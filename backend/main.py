from contextlib import asynccontextmanager  # noqa: EXE002
from pathlib import Path

from database import engine
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from routers import posts, users

BASE_DIR = Path(__file__).resolve().parent
@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    await engine.dispose()


app = FastAPI(lifespan=lifespan)

origins = ["http://localhost:5173",'http://127.0.0.1:8000']
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(users.router, prefix="/users", tags=["USERS"])
app.include_router(posts.router, prefix="/posts", tags=["POSTS"])
app.mount("/media", StaticFiles(directory=BASE_DIR / "media"), name="media")
app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")