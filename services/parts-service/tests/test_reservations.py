import pytest

from app.services import reservations
from app.services.stock import levels_for


def test_reserve_reduces_available(session, filter_part):
    reservations.reserve(session, "FLT-G4-592", 5, "WO-2026-00001")
    row = levels_for(session, "FLT-G4-592")[0]
    assert row.reserved == 5
    assert row.available == 15


def test_cannot_reserve_more_than_available(session, filter_part):
    reservations.reserve(session, "FLT-G4-592", 18, "WO-2026-00002")
    with pytest.raises(reservations.InsufficientStock):
        reservations.reserve(session, "FLT-G4-592", 3, "WO-2026-00003")


def test_consume_takes_stock(session, filter_part):
    r = reservations.reserve(session, "FLT-G4-592", 4, "WO-2026-00004")
    reservations.consume(session, r.id)
    row = levels_for(session, "FLT-G4-592")[0]
    assert (row.on_hand, row.reserved) == (16, 0)


def test_release_frees_stock(session, filter_part):
    r = reservations.reserve(session, "FLT-G4-592", 4, "WO-2026-00005")
    reservations.release(session, r.id)
    assert levels_for(session, "FLT-G4-592")[0].available == 20
