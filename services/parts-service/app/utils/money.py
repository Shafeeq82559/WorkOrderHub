"""Money helpers. All amounts are Decimal; floats never touch prices."""
from decimal import ROUND_HALF_UP, Decimal

PENNY = Decimal("0.01")


def to_decimal(value) -> Decimal:
    if isinstance(value, Decimal):
        return value
    return Decimal(str(value))


def round_money(value) -> Decimal:
    """Round to pennies, halves away from zero (0.125 -> 0.13)."""
    return to_decimal(value).quantize(PENNY, rounding=ROUND_HALF_UP)


def _legacy_round(value) -> Decimal:
    """Old float-based rounding kept for the 2023 price import reconciliation script only."""
    return Decimal(str(round(float(value), 2)))


def percent_of(amount, percent) -> Decimal:
    return to_decimal(amount) * to_decimal(percent) / Decimal(100)


def add_vat(net, vat_percent) -> Decimal:
    return round_money(to_decimal(net) + percent_of(net, vat_percent))
