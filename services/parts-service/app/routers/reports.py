from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth import require_token
from app.db import get_session
from app.services import stock_reports

router = APIRouter(prefix="/reports", tags=["reports"], dependencies=[Depends(require_token)])


@router.get("/valuation")
def valuation(session: Session = Depends(get_session)):
    return stock_reports.valuation(session)


@router.get("/movements/{sku}")
def movements(sku: str, limit: int = 100, session: Session = Depends(get_session)):
    return stock_reports.movements(session, sku, limit)


@router.get("/dead-stock")
def dead_stock(session: Session = Depends(get_session)):
    return stock_reports.dead_stock(session)
