import os

from dotenv import load_dotenv
from sqlalchemy import create_engine, text
from sqlalchemy.orm import declarative_base, sessionmaker

load_dotenv()

LOCAL_SQLITE_URL = "sqlite:///./sql_app.db"


def _build_engine(database_url: str):
    connect_args = {}

    if database_url.startswith("sqlite"):
        connect_args["check_same_thread"] = False
    elif database_url.startswith(("postgresql://", "postgres://")):
        connect_args["connect_timeout"] = 3

    return create_engine(database_url, connect_args=connect_args)


def _resolve_engine():
    configured_url = os.getenv("DATABASE_URL", "").strip()

    if configured_url:
        try:
            candidate_engine = _build_engine(configured_url)
            with candidate_engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            print("[OK] Using configured database")
            return candidate_engine, configured_url
        except Exception as exc:
            print(f"[WARN] Falling back to local SQLite database: {exc}")

    fallback_engine = _build_engine(LOCAL_SQLITE_URL)
    return fallback_engine, LOCAL_SQLITE_URL


engine, SQLALCHEMY_DATABASE_URL = _resolve_engine()
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
