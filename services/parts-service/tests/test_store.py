import pytest

from app.services import store


def test_save_and_fetch_warehouse(session):
    w = store.save_warehouse(session, code="MAIN", name="Central stores", region="CENTRAL", van_stock="no")
    assert store.get_warehouse(session, w.id).name == "Central stores"
    assert store.count_warehouse(session) == 1
    assert store.find_warehouse_by_code(session, "MAIN")[0].id == w.id


def test_unknown_field_rejected(session):
    with pytest.raises(store.BadField):
        store.save_kit(session, colour="red")


def test_update_and_delete(session):
    k = store.save_kit(session, code="K1", name="Filter kit")
    store.update_kit(session, k.id, name="HVAC filter kit")
    assert store.get_kit(session, k.id).name == "HVAC filter kit"
    store.delete_kit(session, k.id)
    with pytest.raises(store.NotFound):
        store.get_kit(session, k.id)


def test_coerce_types(session):
    rule = store.save_reorder_rule(session, warehouse="MAIN", min_level="3", max_level="20", active="yes")
    assert (rule.min_level, rule.max_level, rule.active) == (3, 20, True)
