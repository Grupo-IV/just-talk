import pytest

from app.db import database_url


@pytest.mark.parametrize("scheme", ["postgresql", "postgres", "postgresql+psycopg"])
def test_database_url_uses_psycopg(monkeypatch, scheme: str) -> None:
    monkeypatch.setenv("DATABASE_URL", f"{scheme}://just_talk:test@localhost/just_talk")

    url = database_url()

    assert url.drivername == "postgresql+psycopg"
    assert url.database == "just_talk"


def test_database_url_rejects_other_databases(monkeypatch) -> None:
    monkeypatch.setenv("DATABASE_URL", "sqlite://")

    with pytest.raises(RuntimeError, match="PostgreSQL"):
        database_url()
