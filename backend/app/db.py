import os
from pathlib import Path

from dotenv import dotenv_values
from sqlalchemy import create_engine
from sqlalchemy.engine import URL, Engine, make_url

LOCAL_ENV_FILE = Path(__file__).resolve().parents[2] / ".env"


def database_url() -> URL:
    value = os.environ.get("DATABASE_URL")
    if value is None:
        value = dotenv_values(LOCAL_ENV_FILE).get("DATABASE_URL")
    if not value:
        raise RuntimeError(
            "Defina DATABASE_URL no ambiente ou no ficheiro .env da raiz do projecto."
        )

    url = make_url(value)
    if url.drivername in {"postgres", "postgresql"}:
        url = url.set(drivername="postgresql+psycopg")
    if url.drivername != "postgresql+psycopg":
        raise RuntimeError("DATABASE_URL deve usar PostgreSQL com psycopg.")
    return url


def create_database_engine() -> Engine:
    return create_engine(database_url(), pool_pre_ping=True)
