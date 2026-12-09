"""Stock reports for the stores team."""
from decimal import Decimal

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Part, StockLevel, StockMovement
from app.services.warehouses import display_name
from app.utils.money import round_money


def valuation(session: Session) -> list[dict]:
    """Stock value at cost per warehouse."""
    rows = session.execute(select(StockLevel.warehouse, func.sum(StockLevel.on_hand * Part.cost_price))
                           .join(Part).group_by(StockLevel.warehouse).order_by(StockLevel.warehouse))
    return [{"warehouse": w, "name": display_name(w), "value": round_money(v or Decimal(0))} for w, v in rows]


def movements(session: Session, sku: str, limit: int = 100) -> list[dict]:
    part = session.scalar(select(Part).where(Part.sku == sku))
    if part is None:
        return []
    q = (select(StockMovement).where(StockMovement.part_id == part.id)
         .order_by(StockMovement.created_at.desc()).limit(limit))
    return [{"warehouse": m.warehouse, "delta": m.delta, "reason": m.reason, "reference": m.reference,
             "at": m.created_at.isoformat()} for m in session.scalars(q)]


def dead_stock(session: Session, min_on_hand: int = 1) -> list[dict]:
    """Parts on the shelf that never moved."""
    moved = select(StockMovement.part_id).distinct()
    q = (select(Part.sku, Part.description, StockLevel.warehouse, StockLevel.on_hand).join(StockLevel)
         .where(StockLevel.on_hand >= min_on_hand, Part.id.not_in(moved)).order_by(Part.sku))
    return [{"sku": s, "description": d, "warehouse": w, "on_hand": n} for s, d, w, n in session.execute(q)]
