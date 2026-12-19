import os
from collections.abc import AsyncGenerator

os.environ['DATABASE_URL'] = ('postgresql+psycopg://david:109922@localhost/testblog')
os.environ['S3_BUCKET_NAME']= 'test-bucket'
os.environ['SECRET_KEY']= 'test-secret-key'
os.environ['S3_ACCESS_KEY_ID'] = 'testing-access-key-id'
os.environ['S3_SECRET_ACCESS_KEY'] = 'testing-access-key'
os.environ['AWS_SECRET_KEY'] = 'test-secret-key'
os.environ['AWS_ACCESS_KEY_ID'] = 'testing-access-key-id'

import boto3
import models
import pytest
import pytest_asyncio
from database import Base, get_db
from httpx import ASGITransport, AsyncClient
from main import app
from moto import mock_aws
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import NullPool

pytest_plugins = ['anyio']

@pytest.fixture(scope='session')
def anyio_backend():
    return 'asyncio'

@pytest.fixture(scope='session')
def test_engine():
    engine = create_async_engine(os.environ['DATABASE_URL'],poolclass=NullPool)
    return engine

@pytest_asyncio.fixture(scope="session", autouse=True)
async def setup_database(test_engine):
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    async with test_engine.begin() as conn:
        await conn.run_sync(Base.metadata.drop_all)
    await test_engine.dispose()

@pytest.fixture
async def db_session(test_engine:setup_database) -> AsyncGenerator[AsyncSession]:
    conn = await test_engine.connect()
    trans = await conn.begin()
    test_async_session = async_sessionmaker(bind=conn,class_=AsyncSession,expire_on_commit=False,join_transaction_mode='create_savepoint')
    async with test_async_session() as session:
        try:
            yield session
        finally:
            await session.close()
            await trans.rollback()
            await conn.close()

##Mocked aws##
@pytest.fixture
def mocked_aws():
    with mock_aws():
        s3=boto3.client('s3')
        s3.create_bucket(Bucket=os.environ['S3_BUCKET_NAME'])
        yield s3

@pytest.fixture 
async def client(db_session:AsyncSession,mocked_aws) -> AsyncGenerator[AsyncClient]:
    async def override_get_db():
        yield db_session
    app.dependency_overrides[get_db] = override_get_db
    async with AsyncClient(transport=ASGITransport(app=app),base_url="http://test") as ac:
        yield ac
    app.dependency_overrides.clear()


##Auth Helpers##
async def create_test_user(client:AsyncClient,username:str = 'testuser',email:str = 'test@example.com',password:str = 'testpassword123') -> dict:
    response = await client.post('/users',json={'username':username,'email':email,'password':password})
    assert response.status_code==201 , f'Failed to create user: {response.text}'
    return response.json()

async def login_user(client:AsyncClient,email:str = 'test@example.com',password:str = 'testpassword123' ) -> str:
    response = await client.post('/users/token',data={'username':email,'password':password})
    assert response.status_code == 200, f"Failed to login: {response.text}"
    return response.json()['access_token']


def auth_header(token:str) -> dict[str,str]:
    return {'Authorization':f'Bearer {token}'}

