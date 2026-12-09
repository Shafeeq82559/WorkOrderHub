"""Units of measure used in the catalogue and conversions between them."""
UNITS = {
    "EA": ("each", 1),
    "PR": ("pair", 2),
    "BX10": ("box of 10", 10),
    "BX50": ("box of 50", 50),
    "BX100": ("box of 100", 100),
    "M": ("metre", 1),
    "ROLL50": ("roll of 50 m", 50),
    "L": ("litre", 1),
    "CAN5": ("can of 5 L", 5),
    "KG": ("kilogram", 1),
    "BAG25": ("bag of 25 kg", 25),
}


def base_quantity(unit: str, quantity: int) -> int:
    if unit not in UNITS:
        raise ValueError(f"Unknown unit {unit}")
    return UNITS[unit][1] * quantity


def describe(unit: str) -> str:
    return UNITS.get(unit, (unit, 1))[0]
