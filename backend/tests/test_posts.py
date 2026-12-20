import pytest
from httpx import AsyncClient

from tests.conftest import auth_header, create_test_user, login_user  # noqa: F401


@pytest.mark.anyio
async def test_get_posts(client:AsyncClient):
    response = await client.get('/posts/')
    assert response.status_code == 200
    data = response.json()
    assert data == []
    assert len(data) == 0

@pytest.mark.anyio
async def test_get_users(client:AsyncClient):
    response = await client.get('/users')
    assert response.status_code == 200
    data = response.json()
    assert data == []