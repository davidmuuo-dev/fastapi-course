import os
from collections.abc import AsyncGenerator

os.environ['DATABASE_URL'] = ('postgres+psycopg://bloguser:blogpass@localhost/testblog')
os.environ['S3_BUCKET_NAME']= 'test-bucket'
os.environ['SECRET_KEY']= 'test-secret-key'
os.environ['S3_ACCESS_KEY_ID'] = 'testing-access-key-id'
os.environ['S3_SECRET_ACCESS_KEY'] = 'testing-access-key'
os.environ['AWS_SECRET_KEY'] = 'test-secret-key'
os.environ['AWS_ACCESS_KEY_ID'] = 'testing-access-key-id'

import boto3
import pytest
from database import Base, get_db
from httpx import ASGITransport, AsyncClient
from main import app
from modo import mock_aws
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine
from sqlalchemy.pool import NullPool

pytest_plugins = ['anyio']

@pytest.fixture(scope='session')
def anyio_backend():
    return 'asyncio'

@pytest.fixture('session')
def test_engine():
    engine = create_async_engine()
