"""Sell prices for parts: supplier cost plus markup, rounded to pennies."""
from decimal import Decimal

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import DEFAULT_MARKUP_PERCENT, settings
from app.models import Part
from app.utils.money import percent_of, round_money

CATEGORY_MARKUP = {
    "FILTERS": 40,
    "ELECTRICAL": 30,
    "PLUMBING": 35,
    "LIFT": 25,
    "FIRE": 30,
    "FIXINGS": 60,
    "CONSUMABLES": 50,
}


def markup_for(part: Part) -> int:
    if part.markup_percent is not None:
        return part.markup_percent
    return CATEGORY_MARKUP.get(part.category, DEFAULT_MARKUP_PERCENT)


def sell_price(part: Part) -> Decimal:
    """Cost + markup, rounded half-up to the penny."""
    cost = Decimal(part.cost_price)
    return round_money(cost + percent_of(cost, markup_for(part)))


def price_with_vat(part: Part) -> Decimal:
    net = sell_price(part)
    return round_money(net + percent_of(net, settings.vat_rate_percent))


def price_list(session: Session, category: str | None = None) -> list[dict]:
    query = select(Part).where(Part.discontinued.is_(False)).order_by(Part.sku)
    if category:
        query = query.where(Part.category == category)
    out = []
    for part in session.scalars(query):
        out.append({"sku": part.sku, "description": part.description, "sell_price": sell_price(part),
                    "currency": settings.currency})
    return out
