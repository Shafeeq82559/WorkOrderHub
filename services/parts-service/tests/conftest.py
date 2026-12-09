from decimal import Decimal

import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.db import Base
from app.models import Part, StockLevel, Supplier


@pytest.fixture
def session():
    engine = create_engine("sqlite:///:memory:", future=True)
    Base.metadata.create_all(engine)
    s = sessionmaker(bind=engine, expire_on_commit=False)()
    yield s
    s.close()


@pytest.fixture
def filter_part(session):
    supplier = Supplier(code="AIRCO", name="Airco Supplies")
    session.add(supplier)
    session.flush()
    part = Part(sku="FLT-G4-592", description="G4 panel filter 592x592", category="FILTERS", unit="EA",
                supplier_id=supplier.id, cost_price=Decimal("8.40"), reorder_threshold=6)
    session.add(part)
    session.flush()
    session.add(StockLevel(part_id=part.id, warehouse="MAIN", on_hand=20, reserved=0))
    session.flush()
    return part
