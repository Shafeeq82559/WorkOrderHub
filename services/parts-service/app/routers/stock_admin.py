from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth import require_token
from app.db import get_session
from app.models import Part
from app.schemas import AdjustmentIn, AlertOut, StockOut
from app.services import alerts, stock

router = APIRouter(prefix="/stock", tags=["stock"], dependencies=[Depends(require_token)])


@router.post("/adjust", response_model=StockOut)
def adjust(body: AdjustmentIn, session: Session = Depends(get_session)):
    try:
        row = stock.adjust(session, body.sku, body.warehouse, body.delta, body.reason)
    except stock.UnknownPart:
        raise HTTPException(404, f"Unknown part {body.sku}")
    except ValueError as exc:
        raise HTTPException(409, str(exc))
    return StockOut(sku=body.sku, warehouse=row.warehouse, on_hand=row.on_hand, reserved=row.reserved,
                    available=row.available)


@router.post("/alerts/check", response_model=list[AlertOut])
def run_check(session: Session = Depends(get_session)):
    return [_alert_out(session, a) for a in alerts.check_low_stock(session)]


@router.get("/alerts", response_model=list[AlertOut])
def list_alerts(session: Session = Depends(get_session)):
    return [_alert_out(session, a) for a in alerts.open_alerts(session)]


def _alert_out(session: Session, a) -> AlertOut:
    sku = session.get(Part, a.part_id).sku
    return AlertOut(id=a.id, sku=sku, warehouse=a.warehouse, level=a.level, threshold=a.threshold,
                    acknowledged=a.acknowledged)
