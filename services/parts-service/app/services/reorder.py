"""Suggests reorder quantities from recent usage."""
from datetime import datetime, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Part, StockMovement

COVER_DAYS = 30


def daily_usage(session: Session, part: Part, days: int = 90, now: datetime | None = None) -> float:
    now = now or datetime.utcnow()
    used = session.scalar(select(func.coalesce(func.sum(StockMovement.delta), 0))
                          .where(StockMovement.part_id == part.id, StockMovement.delta < 0,
                                 StockMovement.reason == "CONSUMED",
                                 StockMovement.created_at >= now - timedelta(days=days)))
    return abs(used or 0) / days


def suggested_quantity(session: Session, part: Part, lead_time_days: int) -> int:
    per_day = daily_usage(session, part)
    return max(1, round(per_day * (COVER_DAYS + lead_time_days)))
