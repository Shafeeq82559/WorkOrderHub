"""Stock levels and adjustments."""
from datetime import datetime

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Part, StockLevel, StockMovement


class UnknownPart(LookupError):
    pass


def get_part(session: Session, sku: str) -> Part:
    part = session.scalar(select(Part).where(Part.sku == sku))
    if part is None:
        raise UnknownPart(sku)
    return part


def stock_row(session: Session, part: Part, warehouse: str, create: bool = False) -> StockLevel | None:
    row = session.scalar(select(StockLevel).where(StockLevel.part_id == part.id, StockLevel.warehouse == warehouse))
    if row is None and create:
        row = StockLevel(part_id=part.id, warehouse=warehouse, on_hand=0, reserved=0)
        session.add(row)
        session.flush()
    return row


def levels_for(session: Session, sku: str) -> list[StockLevel]:
    part = get_part(session, sku)
    return list(session.scalars(select(StockLevel).where(StockLevel.part_id == part.id).order_by(StockLevel.warehouse)))


def adjust(session: Session, sku: str, warehouse: str, delta: int, reason: str, reference: str | None = None):
    part = get_part(session, sku)
    row = stock_row(session, part, warehouse, create=True)
    if row.on_hand + delta < 0:
        raise ValueError(f"Adjustment would make {sku} negative in {warehouse}")
    row.on_hand += delta
    row.updated_at = datetime.utcnow()
    session.add(StockMovement(part_id=part.id, warehouse=warehouse, delta=delta, reason=reason, reference=reference))
    return row


def transfer(session: Session, sku: str, source: str, target: str, quantity: int, reference: str):
    if quantity <= 0:
        raise ValueError("quantity must be positive")
    adjust(session, sku, source, -quantity, "TRANSFER_OUT", reference)
    return adjust(session, sku, target, quantity, "TRANSFER_IN", reference)
