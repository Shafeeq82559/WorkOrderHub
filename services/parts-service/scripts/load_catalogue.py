"""Usage: python -m scripts.load_catalogue data/catalogue.csv"""
import sys
from pathlib import Path

from app.db import init_db, session_scope
from app.services.importer import load_catalogue

if __name__ == "__main__":
    init_db()
    with session_scope() as session:
        print(f"Loaded {load_catalogue(session, Path(sys.argv[1]))} parts")
