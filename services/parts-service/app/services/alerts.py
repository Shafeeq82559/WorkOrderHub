"""Low-stock alerts for the stores team."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import LOW_STOCK_DEFAULT_THRESHOLD
from app.models import LowStockAlert, Part, StockLevel


def threshold_for(part: Part) -> int:
    return part.reorder_threshold if part.reorder_threshold is not None else LOW_STOCK_DEFAULT_THRESHOLD


def check_low_stock(session: Session) -> list[LowStockAlert]:
    """Raise an alert for every part/warehouse whose stock is at or below its reorder threshold."""
    raised = []
    rows = session.scalars(select(StockLevel).join(Part).where(Part.discontinued.is_(False)))
    for row in rows:
        threshold = threshold_for(row.part)
        if row.on_hand <= threshold and not _open_alert(session, row):
            alert = LowStockAlert(part_id=row.part_id, warehouse=row.warehouse, level=row.on_hand,
                                  threshold=threshold)
            session.add(alert)
            raised.append(alert)
    session.flush()
    return raised


def _open_alert(session: Session, row: StockLevel) -> bool:
    return session.scalar(select(LowStockAlert.id).where(LowStockAlert.part_id == row.part_id,
                                                         LowStockAlert.warehouse == row.warehouse,
                                                         LowStockAlert.acknowledged.is_(False))) is not None


def acknowledge(session: Session, alert_id: int) -> LowStockAlert:
    alert = session.get(LowStockAlert, alert_id)
    if alert is None:
        raise LookupError(alert_id)
    alert.acknowledged = True
    return alert


def open_alerts(session: Session) -> list[LowStockAlert]:
    return list(session.scalars(select(LowStockAlert).where(LowStockAlert.acknowledged.is_(False))
                                .order_by(LowStockAlert.raised_at)))
