from pathlib import Path

from app.models import Part
from app.services.importer import load_catalogue

DATA = Path(__file__).resolve().parents[1] / "data" / "catalogue.csv"


def test_catalogue_loads(session):
    n = load_catalogue(session, DATA)
    assert n > 1000
    assert session.query(Part).count() == n
