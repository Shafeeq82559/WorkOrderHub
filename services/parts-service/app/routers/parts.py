from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth import require_token
from app.config import settings
from app.db import get_session
from app.schemas import PartOut, PriceOut, StockOut
from app.services import pricing, stock

router = APIRouter(prefix="/parts", tags=["parts"], dependencies=[Depends(require_token)])


@router.get("/{sku}", response_model=PartOut)
def get_part(sku: str, session: Session = Depends(get_session)):
    try:
        return stock.get_part(session, sku)
    except stock.UnknownPart:
        raise HTTPException(404, f"Unknown part {sku}")


@router.get("/{sku}/price", response_model=PriceOut)
def get_price(sku: str, session: Session = Depends(get_session)):
    try:
        part = stock.get_part(session, sku)
    except stock.UnknownPart:
        raise HTTPException(404, f"Unknown part {sku}")
    return PriceOut(sku=part.sku, cost_price=part.cost_price, markup_percent=pricing.markup_for(part),
                    sell_price=pricing.sell_price(part), currency=settings.currency)


@router.get("/{sku}/stock", response_model=list[StockOut])
def get_stock(sku: str, session: Session = Depends(get_session)):
    try:
        rows = stock.levels_for(session, sku)
    except stock.UnknownPart:
        raise HTTPException(404, f"Unknown part {sku}")
    return [StockOut(sku=sku, warehouse=r.warehouse, on_hand=r.on_hand, reserved=r.reserved, available=r.available)
            for r in rows]


@router.get("", response_model=list[dict])
def list_prices(category: str | None = None, session: Session = Depends(get_session)):
    return pricing.price_list(session, category)
