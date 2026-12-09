from app.services import alerts
from app.services.stock import adjust


def test_no_alert_when_stock_healthy(session, filter_part):
    assert alerts.check_low_stock(session) == []


def test_alert_when_stock_drops_to_threshold(session, filter_part):
    adjust(session, "FLT-G4-592", "MAIN", -14, "COUNT")
    raised = alerts.check_low_stock(session)
    assert len(raised) == 1
    assert raised[0].level == 6


def test_alert_not_duplicated(session, filter_part):
    adjust(session, "FLT-G4-592", "MAIN", -15, "COUNT")
    alerts.check_low_stock(session)
    assert alerts.check_low_stock(session) == []
