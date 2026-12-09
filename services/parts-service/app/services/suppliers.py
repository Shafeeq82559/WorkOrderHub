"""Suppliers and purchase orders raised when stock runs low."""
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Part, PurchaseOrder, Supplier


def active_suppliers(session: Session) -> list[Supplier]:
    return list(session.scalars(select(Supplier).where(Supplier.active.is_(True)).order_by(Supplier.name)))


def draft_purchase_order(session: Session, part: Part, quantity: int) -> PurchaseOrder:
    if part.supplier_id is None:
        raise ValueError(f"{part.sku} has no supplier")
    po = PurchaseOrder(supplier_id=part.supplier_id, part_id=part.id, quantity=quantity, status="DRAFT")
    session.add(po)
    session.flush()
    return po


def submit(session: Session, po_id: int) -> PurchaseOrder:
    po = session.get(PurchaseOrder, po_id)
    if po is None or po.status != "DRAFT":
        raise LookupError(po_id)
    po.status = "SUBMITTED"
    return po


def receive(session: Session, po_id: int, warehouse: str = "MAIN") -> PurchaseOrder:
    from app.services.stock import adjust
    po = session.get(PurchaseOrder, po_id)
    if po is None or po.status != "SUBMITTED":
        raise LookupError(po_id)
    part = session.get(Part, po.part_id)
    adjust(session, part.sku, warehouse, po.quantity, "PO_RECEIPT", f"PO-{po.id}")
    po.status = "RECEIVED"
    return po
