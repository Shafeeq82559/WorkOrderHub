"""Loads the supplier catalogue CSV (data/catalogue.csv) into the parts table."""
import csv
from decimal import Decimal
from pathlib import Path

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Part, StockLevel, Supplier

REQUIRED = ("sku", "description", "category", "unit", "supplier_code", "cost_price")


def load_catalogue(session: Session, path: Path) -> int:
    count = 0
    suppliers = {s.code: s for s in session.scalars(select(Supplier))}
    with path.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        missing = [c for c in REQUIRED if c not in (reader.fieldnames or [])]
        if missing:
            raise ValueError(f"catalogue is missing columns: {missing}")
        for row in reader:
            supplier = suppliers.get(row["supplier_code"])
            if supplier is None:
                supplier = Supplier(code=row["supplier_code"], name=row["supplier_code"].title())
                session.add(supplier)
                session.flush()
                suppliers[supplier.code] = supplier
            part = session.scalar(select(Part).where(Part.sku == row["sku"]))
            if part is None:
                part = Part(sku=row["sku"])
                session.add(part)
            part.description = row["description"]
            part.category = row["category"]
            part.unit = row["unit"]
            part.supplier_id = supplier.id
            part.cost_price = Decimal(row["cost_price"])
            part.reorder_threshold = int(row["reorder_threshold"]) if row.get("reorder_threshold") else None
            session.flush()
            if row.get("on_hand"):
                session.add(StockLevel(part_id=part.id, warehouse="MAIN", on_hand=int(row["on_hand"]), reserved=0))
            count += 1
    return count
