"""Warehouses and the regions they serve."""
WAREHOUSES = {
    "MAIN": {"name": "Central stores (Birmingham)", "regions": ["CENTRAL"], "van_stock": False},
    "NTH": {"name": "Leeds depot", "regions": ["NORTH"], "van_stock": False},
    "STH": {"name": "Southampton depot", "regions": ["SOUTH"], "van_stock": False},
    "EST": {"name": "Cambridge depot", "regions": ["EAST"], "van_stock": False},
    "WST": {"name": "Bristol depot", "regions": ["WEST"], "van_stock": False},
    "VAN": {"name": "Technician van stock", "regions": ["NORTH", "SOUTH", "EAST", "WEST", "CENTRAL"],
            "van_stock": True},
}


def for_region(region: str) -> list[str]:
    return [code for code, w in WAREHOUSES.items() if region in w["regions"] and not w["van_stock"]]


def is_known(code: str) -> bool:
    return code in WAREHOUSES


def display_name(code: str) -> str:
    return WAREHOUSES.get(code, {"name": code})["name"]
