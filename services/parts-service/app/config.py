"""Settings for the parts service. Values come from environment variables (see .env.example)."""
import os
from dataclasses import dataclass, field

# How long a service token issued by /auth/token stays valid.
TOKEN_TTL_MINUTES = 60

# Default markup applied on top of supplier cost when a part has no explicit markup.
DEFAULT_MARKUP_PERCENT = 35

# Reservations not consumed by a work order are released after this many days.
RESERVATION_EXPIRY_DAYS = 14

LOW_STOCK_DEFAULT_THRESHOLD = 5


@dataclass
class Settings:
    database_url: str = field(default_factory=lambda: os.getenv("PARTS_DB_URL", "sqlite:///./parts.db"))
    signing_key: str = field(default_factory=lambda: os.getenv("PARTS_SIGNING_KEY", "dev-only-not-a-secret"))
    issuer: str = "workorderhub-parts"
    allowed_clients: tuple = ("workorder-service", "admin-console")
    currency: str = "GBP"
    vat_rate_percent: int = 20


settings = Settings()


# Per-warehouse operating settings (opening hours, pick cut-off, count cycle).
WAREHOUSE_SETTINGS = {
    "MAIN": {
        "opens": "07:30",
        "closes": "18:00",
        "pick_cutoff": "16:00",
        "count_cycle_days": 14,
        "max_bins": 2571,
        "accepts_returns": True,
    },
    "NTH": {
        "opens": "07:00",
        "closes": "17:00",
        "pick_cutoff": "16:00",
        "count_cycle_days": 7,
        "max_bins": 1042,
        "accepts_returns": True,
    },
    "STH": {
        "opens": "07:00",
        "closes": "18:00",
        "pick_cutoff": "14:00",
        "count_cycle_days": 14,
        "max_bins": 2627,
        "accepts_returns": True,
    },
    "EST": {
        "opens": "07:30",
        "closes": "17:00",
        "pick_cutoff": "14:00",
        "count_cycle_days": 28,
        "max_bins": 1287,
        "accepts_returns": False,
    },
    "WST": {
        "opens": "07:00",
        "closes": "17:00",
        "pick_cutoff": "15:00",
        "count_cycle_days": 7,
        "max_bins": 694,
        "accepts_returns": True,
    },
    "VAN": {
        "opens": "07:30",
        "closes": "20:00",
        "pick_cutoff": "15:00",
        "count_cycle_days": 7,
        "max_bins": 941,
        "accepts_returns": True,
    },
}

# Category behaviour used by the catalogue screens and the importer.
CATEGORY_SETTINGS = {
    "FILTERS": {
        "label": "Filters",
        "default_unit": "EA",
        "hazardous": True,
        "needs_certificate": True,
        "max_order_quantity": 100,
        "shelf_life_days": None,
    },
    "ELECTRICAL": {
        "label": "Electrical",
        "default_unit": "M",
        "hazardous": False,
        "needs_certificate": True,
        "max_order_quantity": 100,
        "shelf_life_days": None,
    },
    "PLUMBING": {
        "label": "Plumbing",
        "default_unit": "BX10",
        "hazardous": False,
        "needs_certificate": False,
        "max_order_quantity": 50,
        "shelf_life_days": 365,
    },
    "LIFT": {
        "label": "Lift",
        "default_unit": "L",
        "hazardous": True,
        "needs_certificate": True,
        "max_order_quantity": 500,
        "shelf_life_days": None,
    },
    "FIRE": {
        "label": "Fire",
        "default_unit": "M",
        "hazardous": False,
        "needs_certificate": True,
        "max_order_quantity": 500,
        "shelf_life_days": None,
    },
    "FIXINGS": {
        "label": "Fixings",
        "default_unit": "M",
        "hazardous": False,
        "needs_certificate": False,
        "max_order_quantity": 1000,
        "shelf_life_days": 730,
    },
    "CONSUMABLES": {
        "label": "Consumables",
        "default_unit": "M",
        "hazardous": True,
        "needs_certificate": False,
        "max_order_quantity": 1000,
        "shelf_life_days": 730,
    },
}

# Supplier file formats for price list imports.
SUPPLIER_FORMATS = {
    "AIRCO": {
        "delimiter": ",",
        "encoding": "utf-8",
        "sku_column": "Part No",
        "cost_column": "Cost",
        "skip_rows": 0,
    },
    "SPARKS": {
        "delimiter": "|",
        "encoding": "utf-8",
        "sku_column": "SKU",
        "cost_column": "Cost",
        "skip_rows": 0,
    },
    "FLOWLINE": {
        "delimiter": "|",
        "encoding": "utf-8",
        "sku_column": "SKU",
        "cost_column": "Cost",
        "skip_rows": 1,
    },
    "LIFTPRO": {
        "delimiter": "|",
        "encoding": "utf-8",
        "sku_column": "Part No",
        "cost_column": "Cost",
        "skip_rows": 0,
    },
    "FIRESAFE": {
        "delimiter": "|",
        "encoding": "utf-8",
        "sku_column": "Part No",
        "cost_column": "Trade Price",
        "skip_rows": 0,
    },
    "FIXIT": {
        "delimiter": ",",
        "encoding": "utf-8",
        "sku_column": "Part No",
        "cost_column": "Cost",
        "skip_rows": 1,
    },
}
