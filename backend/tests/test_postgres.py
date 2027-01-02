import os

import pytest
from sqlalchemy import inspect, text

from app.db import create_database_engine


def test_migrated_users_schema(monkeypatch: pytest.MonkeyPatch) -> None:
    test_url = os.environ.get("TEST_DATABASE_URL")
    if not test_url:
        pytest.skip("Configure TEST_DATABASE_URL para testar o PostgreSQL.")

    monkeypatch.setenv("DATABASE_URL", test_url)
    engine = create_database_engine()
    try:
        with engine.connect() as connection:
            server_version = connection.scalar(text("SHOW server_version_num"))
            assert server_version is not None
            assert 160000 <= int(server_version) < 170000
            schema = inspect(connection)
            assert {column["name"] for column in schema.get_columns("users")} == {
                "id",
                "email",
                "password_hash",
                "created_at",
            }
            assert any(
                constraint["column_names"] == ["email"]
                for constraint in schema.get_unique_constraints("users")
            )
    finally:
        engine.dispose()
