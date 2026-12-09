"""Holding stock for work orders so two jobs can't promise the same part."""
from datetime import date, timedelta

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import RESERVATION_EXPIRY_DAYS
from app.models import Reservation
from app.services.stock import get_part, stock_row


class InsufficientStock(Exception):
    pass


def reserve(session: Session, sku: str, quantity: int, reference: str, warehouse: str = "MAIN",
            today: date | None = None) -> Reservation:
    """Hold `quantity` units for a work order. Fails if fewer are available (on hand minus already reserved)."""
    part = get_part(session, sku)
    row = stock_row(session, part, warehouse)
    if row is None or row.available < quantity:
        have = 0 if row is None else row.available
        raise InsufficientStock(f"Only {have} x {sku} available in {warehouse}")
    row.reserved += quantity
    today = today or date.today()
    reservation = Reservation(part_id=part.id, warehouse=warehouse, quantity=quantity, reference=reference,
                              status="HELD", expires_on=today + timedelta(days=RESERVATION_EXPIRY_DAYS))
    session.add(reservation)
    session.flush()
    return reservation


def release(session: Session, reservation_id: int) -> Reservation:
    reservation = session.get(Reservation, reservation_id)
    if reservation is None or reservation.status != "HELD":
        raise LookupError(f"No held reservation {reservation_id}")
    row = stock_row(session, get_part_by_id(session, reservation.part_id), reservation.warehouse)
    row.reserved -= reservation.quantity
    reservation.status = "RELEASED"
    return reservation


def consume(session: Session, reservation_id: int) -> Reservation:
    """Parts were fitted: take them off the shelf for good."""
    reservation = session.get(Reservation, reservation_id)
    if reservation is None or reservation.status != "HELD":
        raise LookupError(f"No held reservation {reservation_id}")
    row = stock_row(session, get_part_by_id(session, reservation.part_id), reservation.warehouse)
    row.reserved -= reservation.quantity
    row.on_hand -= reservation.quantity
    reservation.status = "CONSUMED"
    return reservation


def expire_old(session: Session, today: date | None = None) -> int:
    today = today or date.today()
    count = 0
    for reservation in session.scalars(select(Reservation).where(Reservation.status == "HELD",
                                                                  Reservation.expires_on < today)):
        release(session, reservation.id)
        count += 1
    return count


def for_reference(session: Session, reference: str) -> list[Reservation]:
    return list(session.scalars(select(Reservation).where(Reservation.reference == reference)))


def get_part_by_id(session: Session, part_id: int):
    from app.models import Part
    return session.get(Part, part_id)
