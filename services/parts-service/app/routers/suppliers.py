from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth import require_token
from app.db import get_session
from app.services import suppliers
from app.services.stock import UnknownPart, get_part

router = APIRouter(prefix="/suppliers", tags=["suppliers"], dependencies=[Depends(require_token)])


@router.get("")
def list_suppliers(session: Session = Depends(get_session)):
    return [{"code": s.code, "name": s.name, "lead_time_days": s.lead_time_days} for s in
            suppliers.active_suppliers(session)]


@router.post("/purchase-orders")
def draft_po(sku: str, quantity: int, session: Session = Depends(get_session)):
    try:
        po = suppliers.draft_purchase_order(session, get_part(session, sku), quantity)
    except UnknownPart:
        raise HTTPException(404, f"Unknown part {sku}")
    except ValueError as exc:
        raise HTTPException(409, str(exc))
    return {"id": po.id, "status": po.status}


@router.post("/purchase-orders/{po_id}/submit")
def submit_po(po_id: int, session: Session = Depends(get_session)):
    try:
        return {"id": po_id, "status": suppliers.submit(session, po_id).status}
    except LookupError:
        raise HTTPException(404, f"No draft purchase order {po_id}")


@router.post("/purchase-orders/{po_id}/receive")
def receive_po(po_id: int, warehouse: str = "MAIN", session: Session = Depends(get_session)):
    try:
        return {"id": po_id, "status": suppliers.receive(session, po_id, warehouse).status}
    except LookupError:
        raise HTTPException(404, f"No submitted purchase order {po_id}")
