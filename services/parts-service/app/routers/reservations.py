from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth import require_token
from app.db import get_session
from app.schemas import ReservationIn, ReservationOut
from app.services import reservations
from app.services.stock import UnknownPart

router = APIRouter(prefix="/reservations", tags=["reservations"], dependencies=[Depends(require_token)])


def _out(r, sku):
    return ReservationOut(id=r.id, sku=sku, warehouse=r.warehouse, quantity=r.quantity, reference=r.reference,
                          status=r.status)


@router.post("", response_model=ReservationOut, status_code=201)
def create(body: ReservationIn, session: Session = Depends(get_session)):
    try:
        r = reservations.reserve(session, body.sku, body.quantity, body.reference, body.warehouse)
    except UnknownPart:
        raise HTTPException(404, f"Unknown part {body.sku}")
    except reservations.InsufficientStock as exc:
        raise HTTPException(409, str(exc))
    return _out(r, body.sku)


@router.post("/{reservation_id}/release", response_model=ReservationOut)
def release(reservation_id: int, session: Session = Depends(get_session)):
    try:
        r = reservations.release(session, reservation_id)
    except LookupError as exc:
        raise HTTPException(404, str(exc))
    return _out(r, reservations.get_part_by_id(session, r.part_id).sku)


@router.post("/{reservation_id}/consume", response_model=ReservationOut)
def consume(reservation_id: int, session: Session = Depends(get_session)):
    try:
        r = reservations.consume(session, reservation_id)
    except LookupError as exc:
        raise HTTPException(404, str(exc))
    return _out(r, reservations.get_part_by_id(session, r.part_id).sku)
