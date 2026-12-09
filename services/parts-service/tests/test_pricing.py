from decimal import Decimal

from app.models import Part
from app.services.pricing import markup_for, sell_price
from app.utils.money import round_money


def test_category_markup_applies(filter_part):
    assert markup_for(filter_part) == 40
    assert sell_price(filter_part) == Decimal("11.76")


def test_explicit_markup_wins():
    part = Part(sku="X", description="x", category="FILTERS", cost_price=Decimal("10.00"), markup_percent=10)
    assert sell_price(part) == Decimal("11.00")


def test_round_money_pennies():
    assert round_money("2.345") == Decimal("2.35")
    assert round_money(Decimal("7")) == Decimal("7.00")
