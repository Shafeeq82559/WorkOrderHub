"""Request and response bodies."""
from decimal import Decimal

from pydantic import BaseModel, Field


class PartOut(BaseModel):
    sku: str
    description: str
    category: str
    unit: str
    discontinued: bool


class PriceOut(BaseModel):
    sku: str
    cost_price: Decimal
    markup_percent: int
    sell_price: Decimal
    currency: str


class StockOut(BaseModel):
    sku: str
    warehouse: str
    on_hand: int
    reserved: int
    available: int


class ReservationIn(BaseModel):
    sku: str
    quantity: int = Field(gt=0)
    reference: str = Field(min_length=3, max_length=40)
    warehouse: str = "MAIN"


class ReservationOut(BaseModel):
    id: int
    sku: str
    warehouse: str
    quantity: int
    reference: str
    status: str


class AdjustmentIn(BaseModel):
    sku: str
    warehouse: str = "MAIN"
    delta: int
    reason: str = Field(min_length=3, max_length=40)


class TokenIn(BaseModel):
    client_id: str
    client_secret: str


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in: int


class AlertOut(BaseModel):
    id: int
    sku: str
    warehouse: str
    level: int
    threshold: int
    acknowledged: bool
