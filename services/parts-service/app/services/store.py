"""Save-and-fetch functions for the stores tables. Routers and jobs call these instead of building queries."""
from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import (
    Warehouse,
    Bin,
    BinStock,
    PriceHistory,
    SupplierContact,
    SupplierPriceList,
    PartCompatibility,
    StockCount,
    StockCountLine,
    ReturnNote,
    ReturnLine,
    TransferNote,
    TransferLine,
    DeliveryNote,
    DeliveryLine,
    PartImage,
    PartDocument,
    CategoryRule,
    ReorderRule,
    VanStockCheck,
    Kit,
    KitComponent,
    AuditLog,
    Manufacturer,
    EquipmentModel,
    Substitute,
    Backorder,
    VanAssignment,
    ScrapNote,
    PriceAgreement,
    CustomerPartPrice,
    Hazard,
    CountSchedule,
    ImportRun,
    ImportFailure,
)

MAX_PAGE = 500


class NotFound(LookupError):
    pass


class BadField(ValueError):
    pass


def _page(limit: int, offset: int) -> tuple[int, int]:
    return max(1, min(limit, MAX_PAGE)), max(0, offset)


def _coerce(kind: str, value):
    if value is None or value == '':
        return None
    if kind == 'int':
        return int(value)
    if kind == 'num':
        return Decimal(str(value))
    if kind == 'date':
        return value if isinstance(value, date) else date.fromisoformat(str(value))
    if kind == 'dt':
        return value if isinstance(value, datetime) else datetime.fromisoformat(str(value))
    if kind == 'bool':
        return value if isinstance(value, bool) else str(value).lower() in ('1', 'true', 'yes', 'y')
    return str(value).strip()


# ---- warehouses

WAREHOUSE_FIELDS = {
    "code": "str",
    "name": "str",
    "region": "str",
    "address": "str",
    "manager_email": "str",
    "phone": "str",
    "van_stock": "bool",
    "active": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_warehouse(session: Session, item_id: int) -> Warehouse:
    item = session.get(Warehouse, item_id)
    if item is None:
        raise NotFound(f"Warehouse {item_id} not found")
    return item


def list_warehouse(session: Session, limit: int = 100, offset: int = 0) -> list[Warehouse]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Warehouse).order_by(Warehouse.id).limit(limit).offset(offset)))


def count_warehouse(session: Session) -> int:
    return session.scalar(select(func.count(Warehouse.id))) or 0


def save_warehouse(session: Session, **fields) -> Warehouse:
    unknown = set(fields) - set(WAREHOUSE_FIELDS)
    if unknown:
        raise BadField(f"Warehouse has no fields {sorted(unknown)}")
    item = Warehouse(**{k: _coerce(WAREHOUSE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_warehouse(session: Session, item_id: int, **fields) -> Warehouse:
    item = get_warehouse(session, item_id)
    for key, value in fields.items():
        if key not in WAREHOUSE_FIELDS:
            raise BadField(f"Warehouse has no field {key}")
        setattr(item, key, _coerce(WAREHOUSE_FIELDS[key], value))
    session.flush()
    return item


def delete_warehouse(session: Session, item_id: int) -> None:
    session.delete(get_warehouse(session, item_id))
    session.flush()


def find_warehouse_by_code(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.code == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_code(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.code.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_name(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.name == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_name(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.name.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_region(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.region == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_region(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.region.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_address(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.address == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_address(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.address.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_manager_email(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.manager_email == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_manager_email(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.manager_email.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_phone(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.phone == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_phone(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.phone.ilike(like)).order_by(Warehouse.id).limit(limit)))


def list_warehouse_where_van_stock(session: Session, flag: bool = True) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.van_stock.is_(flag)).order_by(Warehouse.id)))


def list_warehouse_where_active(session: Session, flag: bool = True) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.active.is_(flag)).order_by(Warehouse.id)))


def list_warehouse_created_at_between(session: Session, start, end) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.created_at >= start, Warehouse.created_at <= end).order_by(Warehouse.created_at)))


def find_warehouse_by_created_by(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.created_by == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_created_by(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.created_by.ilike(like)).order_by(Warehouse.id).limit(limit)))


def list_warehouse_updated_at_between(session: Session, start, end) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.updated_at >= start, Warehouse.updated_at <= end).order_by(Warehouse.updated_at)))


def find_warehouse_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.updated_by == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.updated_by.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.notes_internal == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.notes_internal.ilike(like)).order_by(Warehouse.id).limit(limit)))


def find_warehouse_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Warehouse]:
    return list(session.scalars(select(Warehouse).where(Warehouse.external_ref == value).order_by(Warehouse.id).limit(limit)))


def search_warehouse_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Warehouse]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Warehouse).where(Warehouse.external_ref.ilike(like)).order_by(Warehouse.id).limit(limit)))


# ---- bins

BIN_FIELDS = {
    "warehouse_code": "str",
    "aisle": "str",
    "shelf": "str",
    "position": "str",
    "capacity": "int",
    "label": "str",
    "active": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_bin(session: Session, item_id: int) -> Bin:
    item = session.get(Bin, item_id)
    if item is None:
        raise NotFound(f"Bin {item_id} not found")
    return item


def list_bin(session: Session, limit: int = 100, offset: int = 0) -> list[Bin]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Bin).order_by(Bin.id).limit(limit).offset(offset)))


def count_bin(session: Session) -> int:
    return session.scalar(select(func.count(Bin.id))) or 0


def save_bin(session: Session, **fields) -> Bin:
    unknown = set(fields) - set(BIN_FIELDS)
    if unknown:
        raise BadField(f"Bin has no fields {sorted(unknown)}")
    item = Bin(**{k: _coerce(BIN_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_bin(session: Session, item_id: int, **fields) -> Bin:
    item = get_bin(session, item_id)
    for key, value in fields.items():
        if key not in BIN_FIELDS:
            raise BadField(f"Bin has no field {key}")
        setattr(item, key, _coerce(BIN_FIELDS[key], value))
    session.flush()
    return item


def delete_bin(session: Session, item_id: int) -> None:
    session.delete(get_bin(session, item_id))
    session.flush()


def find_bin_by_warehouse_code(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.warehouse_code == value).order_by(Bin.id).limit(limit)))


def search_bin_by_warehouse_code(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.warehouse_code.ilike(like)).order_by(Bin.id).limit(limit)))


def find_bin_by_aisle(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.aisle == value).order_by(Bin.id).limit(limit)))


def search_bin_by_aisle(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.aisle.ilike(like)).order_by(Bin.id).limit(limit)))


def find_bin_by_shelf(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.shelf == value).order_by(Bin.id).limit(limit)))


def search_bin_by_shelf(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.shelf.ilike(like)).order_by(Bin.id).limit(limit)))


def find_bin_by_position(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.position == value).order_by(Bin.id).limit(limit)))


def search_bin_by_position(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.position.ilike(like)).order_by(Bin.id).limit(limit)))


def find_bin_by_label(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.label == value).order_by(Bin.id).limit(limit)))


def search_bin_by_label(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.label.ilike(like)).order_by(Bin.id).limit(limit)))


def list_bin_where_active(session: Session, flag: bool = True) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.active.is_(flag)).order_by(Bin.id)))


def list_bin_created_at_between(session: Session, start, end) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.created_at >= start, Bin.created_at <= end).order_by(Bin.created_at)))


def find_bin_by_created_by(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.created_by == value).order_by(Bin.id).limit(limit)))


def search_bin_by_created_by(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.created_by.ilike(like)).order_by(Bin.id).limit(limit)))


def list_bin_updated_at_between(session: Session, start, end) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.updated_at >= start, Bin.updated_at <= end).order_by(Bin.updated_at)))


def find_bin_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.updated_by == value).order_by(Bin.id).limit(limit)))


def search_bin_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.updated_by.ilike(like)).order_by(Bin.id).limit(limit)))


def find_bin_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.notes_internal == value).order_by(Bin.id).limit(limit)))


def search_bin_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.notes_internal.ilike(like)).order_by(Bin.id).limit(limit)))


def find_bin_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Bin]:
    return list(session.scalars(select(Bin).where(Bin.external_ref == value).order_by(Bin.id).limit(limit)))


def search_bin_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Bin]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Bin).where(Bin.external_ref.ilike(like)).order_by(Bin.id).limit(limit)))


# ---- bin_stock

BIN_STOCK_FIELDS = {
    "bin_id": "int",
    "part_id": "int",
    "quantity": "int",
    "counted_at": "dt",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_bin_stock(session: Session, item_id: int) -> BinStock:
    item = session.get(BinStock, item_id)
    if item is None:
        raise NotFound(f"BinStock {item_id} not found")
    return item


def list_bin_stock(session: Session, limit: int = 100, offset: int = 0) -> list[BinStock]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(BinStock).order_by(BinStock.id).limit(limit).offset(offset)))


def count_bin_stock(session: Session) -> int:
    return session.scalar(select(func.count(BinStock.id))) or 0


def save_bin_stock(session: Session, **fields) -> BinStock:
    unknown = set(fields) - set(BIN_STOCK_FIELDS)
    if unknown:
        raise BadField(f"BinStock has no fields {sorted(unknown)}")
    item = BinStock(**{k: _coerce(BIN_STOCK_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_bin_stock(session: Session, item_id: int, **fields) -> BinStock:
    item = get_bin_stock(session, item_id)
    for key, value in fields.items():
        if key not in BIN_STOCK_FIELDS:
            raise BadField(f"BinStock has no field {key}")
        setattr(item, key, _coerce(BIN_STOCK_FIELDS[key], value))
    session.flush()
    return item


def delete_bin_stock(session: Session, item_id: int) -> None:
    session.delete(get_bin_stock(session, item_id))
    session.flush()


def list_bin_stock_for_bin(session: Session, parent_id: int) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.bin_id == parent_id).order_by(BinStock.id)))


def list_bin_stock_for_part(session: Session, parent_id: int) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.part_id == parent_id).order_by(BinStock.id)))


def list_bin_stock_counted_at_between(session: Session, start, end) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.counted_at >= start, BinStock.counted_at <= end).order_by(BinStock.counted_at)))


def list_bin_stock_created_at_between(session: Session, start, end) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.created_at >= start, BinStock.created_at <= end).order_by(BinStock.created_at)))


def find_bin_stock_by_created_by(session: Session, value: str, limit: int = 100) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.created_by == value).order_by(BinStock.id).limit(limit)))


def search_bin_stock_by_created_by(session: Session, text: str, limit: int = 100) -> list[BinStock]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(BinStock).where(BinStock.created_by.ilike(like)).order_by(BinStock.id).limit(limit)))


def list_bin_stock_updated_at_between(session: Session, start, end) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.updated_at >= start, BinStock.updated_at <= end).order_by(BinStock.updated_at)))


def find_bin_stock_by_updated_by(session: Session, value: str, limit: int = 100) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.updated_by == value).order_by(BinStock.id).limit(limit)))


def search_bin_stock_by_updated_by(session: Session, text: str, limit: int = 100) -> list[BinStock]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(BinStock).where(BinStock.updated_by.ilike(like)).order_by(BinStock.id).limit(limit)))


def find_bin_stock_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.notes_internal == value).order_by(BinStock.id).limit(limit)))


def search_bin_stock_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[BinStock]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(BinStock).where(BinStock.notes_internal.ilike(like)).order_by(BinStock.id).limit(limit)))


def find_bin_stock_by_external_ref(session: Session, value: str, limit: int = 100) -> list[BinStock]:
    return list(session.scalars(select(BinStock).where(BinStock.external_ref == value).order_by(BinStock.id).limit(limit)))


def search_bin_stock_by_external_ref(session: Session, text: str, limit: int = 100) -> list[BinStock]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(BinStock).where(BinStock.external_ref.ilike(like)).order_by(BinStock.id).limit(limit)))


# ---- price_history

PRICE_HISTORY_FIELDS = {
    "part_id": "int",
    "cost_price": "num",
    "effective_from": "date",
    "source": "str",
    "changed_by": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_price_history(session: Session, item_id: int) -> PriceHistory:
    item = session.get(PriceHistory, item_id)
    if item is None:
        raise NotFound(f"PriceHistory {item_id} not found")
    return item


def list_price_history(session: Session, limit: int = 100, offset: int = 0) -> list[PriceHistory]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(PriceHistory).order_by(PriceHistory.id).limit(limit).offset(offset)))


def count_price_history(session: Session) -> int:
    return session.scalar(select(func.count(PriceHistory.id))) or 0


def save_price_history(session: Session, **fields) -> PriceHistory:
    unknown = set(fields) - set(PRICE_HISTORY_FIELDS)
    if unknown:
        raise BadField(f"PriceHistory has no fields {sorted(unknown)}")
    item = PriceHistory(**{k: _coerce(PRICE_HISTORY_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_price_history(session: Session, item_id: int, **fields) -> PriceHistory:
    item = get_price_history(session, item_id)
    for key, value in fields.items():
        if key not in PRICE_HISTORY_FIELDS:
            raise BadField(f"PriceHistory has no field {key}")
        setattr(item, key, _coerce(PRICE_HISTORY_FIELDS[key], value))
    session.flush()
    return item


def delete_price_history(session: Session, item_id: int) -> None:
    session.delete(get_price_history(session, item_id))
    session.flush()


def list_price_history_for_part(session: Session, parent_id: int) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.part_id == parent_id).order_by(PriceHistory.id)))


def list_price_history_effective_from_between(session: Session, start, end) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.effective_from >= start, PriceHistory.effective_from <= end).order_by(PriceHistory.effective_from)))


def find_price_history_by_source(session: Session, value: str, limit: int = 100) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.source == value).order_by(PriceHistory.id).limit(limit)))


def search_price_history_by_source(session: Session, text: str, limit: int = 100) -> list[PriceHistory]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceHistory).where(PriceHistory.source.ilike(like)).order_by(PriceHistory.id).limit(limit)))


def find_price_history_by_changed_by(session: Session, value: str, limit: int = 100) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.changed_by == value).order_by(PriceHistory.id).limit(limit)))


def search_price_history_by_changed_by(session: Session, text: str, limit: int = 100) -> list[PriceHistory]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceHistory).where(PriceHistory.changed_by.ilike(like)).order_by(PriceHistory.id).limit(limit)))


def list_price_history_created_at_between(session: Session, start, end) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.created_at >= start, PriceHistory.created_at <= end).order_by(PriceHistory.created_at)))


def find_price_history_by_created_by(session: Session, value: str, limit: int = 100) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.created_by == value).order_by(PriceHistory.id).limit(limit)))


def search_price_history_by_created_by(session: Session, text: str, limit: int = 100) -> list[PriceHistory]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceHistory).where(PriceHistory.created_by.ilike(like)).order_by(PriceHistory.id).limit(limit)))


def list_price_history_updated_at_between(session: Session, start, end) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.updated_at >= start, PriceHistory.updated_at <= end).order_by(PriceHistory.updated_at)))


def find_price_history_by_updated_by(session: Session, value: str, limit: int = 100) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.updated_by == value).order_by(PriceHistory.id).limit(limit)))


def search_price_history_by_updated_by(session: Session, text: str, limit: int = 100) -> list[PriceHistory]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceHistory).where(PriceHistory.updated_by.ilike(like)).order_by(PriceHistory.id).limit(limit)))


def find_price_history_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.notes_internal == value).order_by(PriceHistory.id).limit(limit)))


def search_price_history_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[PriceHistory]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceHistory).where(PriceHistory.notes_internal.ilike(like)).order_by(PriceHistory.id).limit(limit)))


def find_price_history_by_external_ref(session: Session, value: str, limit: int = 100) -> list[PriceHistory]:
    return list(session.scalars(select(PriceHistory).where(PriceHistory.external_ref == value).order_by(PriceHistory.id).limit(limit)))


def search_price_history_by_external_ref(session: Session, text: str, limit: int = 100) -> list[PriceHistory]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceHistory).where(PriceHistory.external_ref.ilike(like)).order_by(PriceHistory.id).limit(limit)))


# ---- supplier_contacts

SUPPLIER_CONTACT_FIELDS = {
    "supplier_id": "int",
    "name": "str",
    "email": "str",
    "phone": "str",
    "role": "str",
    "primary_contact": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_supplier_contact(session: Session, item_id: int) -> SupplierContact:
    item = session.get(SupplierContact, item_id)
    if item is None:
        raise NotFound(f"SupplierContact {item_id} not found")
    return item


def list_supplier_contact(session: Session, limit: int = 100, offset: int = 0) -> list[SupplierContact]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(SupplierContact).order_by(SupplierContact.id).limit(limit).offset(offset)))


def count_supplier_contact(session: Session) -> int:
    return session.scalar(select(func.count(SupplierContact.id))) or 0


def save_supplier_contact(session: Session, **fields) -> SupplierContact:
    unknown = set(fields) - set(SUPPLIER_CONTACT_FIELDS)
    if unknown:
        raise BadField(f"SupplierContact has no fields {sorted(unknown)}")
    item = SupplierContact(**{k: _coerce(SUPPLIER_CONTACT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_supplier_contact(session: Session, item_id: int, **fields) -> SupplierContact:
    item = get_supplier_contact(session, item_id)
    for key, value in fields.items():
        if key not in SUPPLIER_CONTACT_FIELDS:
            raise BadField(f"SupplierContact has no field {key}")
        setattr(item, key, _coerce(SUPPLIER_CONTACT_FIELDS[key], value))
    session.flush()
    return item


def delete_supplier_contact(session: Session, item_id: int) -> None:
    session.delete(get_supplier_contact(session, item_id))
    session.flush()


def list_supplier_contact_for_supplier(session: Session, parent_id: int) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.supplier_id == parent_id).order_by(SupplierContact.id)))


def find_supplier_contact_by_name(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.name == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_name(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.name.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def find_supplier_contact_by_email(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.email == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_email(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.email.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def find_supplier_contact_by_phone(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.phone == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_phone(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.phone.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def find_supplier_contact_by_role(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.role == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_role(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.role.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def list_supplier_contact_where_primary_contact(session: Session, flag: bool = True) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.primary_contact.is_(flag)).order_by(SupplierContact.id)))


def list_supplier_contact_created_at_between(session: Session, start, end) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.created_at >= start, SupplierContact.created_at <= end).order_by(SupplierContact.created_at)))


def find_supplier_contact_by_created_by(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.created_by == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_created_by(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.created_by.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def list_supplier_contact_updated_at_between(session: Session, start, end) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.updated_at >= start, SupplierContact.updated_at <= end).order_by(SupplierContact.updated_at)))


def find_supplier_contact_by_updated_by(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.updated_by == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_updated_by(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.updated_by.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def find_supplier_contact_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.notes_internal == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.notes_internal.ilike(like)).order_by(SupplierContact.id).limit(limit)))


def find_supplier_contact_by_external_ref(session: Session, value: str, limit: int = 100) -> list[SupplierContact]:
    return list(session.scalars(select(SupplierContact).where(SupplierContact.external_ref == value).order_by(SupplierContact.id).limit(limit)))


def search_supplier_contact_by_external_ref(session: Session, text: str, limit: int = 100) -> list[SupplierContact]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierContact).where(SupplierContact.external_ref.ilike(like)).order_by(SupplierContact.id).limit(limit)))


# ---- supplier_price_lists

SUPPLIER_PRICE_LIST_FIELDS = {
    "supplier_id": "int",
    "reference": "str",
    "valid_from": "date",
    "valid_to": "date",
    "currency": "str",
    "imported_at": "dt",
    "row_count": "int",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_supplier_price_list(session: Session, item_id: int) -> SupplierPriceList:
    item = session.get(SupplierPriceList, item_id)
    if item is None:
        raise NotFound(f"SupplierPriceList {item_id} not found")
    return item


def list_supplier_price_list(session: Session, limit: int = 100, offset: int = 0) -> list[SupplierPriceList]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(SupplierPriceList).order_by(SupplierPriceList.id).limit(limit).offset(offset)))


def count_supplier_price_list(session: Session) -> int:
    return session.scalar(select(func.count(SupplierPriceList.id))) or 0


def save_supplier_price_list(session: Session, **fields) -> SupplierPriceList:
    unknown = set(fields) - set(SUPPLIER_PRICE_LIST_FIELDS)
    if unknown:
        raise BadField(f"SupplierPriceList has no fields {sorted(unknown)}")
    item = SupplierPriceList(**{k: _coerce(SUPPLIER_PRICE_LIST_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_supplier_price_list(session: Session, item_id: int, **fields) -> SupplierPriceList:
    item = get_supplier_price_list(session, item_id)
    for key, value in fields.items():
        if key not in SUPPLIER_PRICE_LIST_FIELDS:
            raise BadField(f"SupplierPriceList has no field {key}")
        setattr(item, key, _coerce(SUPPLIER_PRICE_LIST_FIELDS[key], value))
    session.flush()
    return item


def delete_supplier_price_list(session: Session, item_id: int) -> None:
    session.delete(get_supplier_price_list(session, item_id))
    session.flush()


def list_supplier_price_list_for_supplier(session: Session, parent_id: int) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.supplier_id == parent_id).order_by(SupplierPriceList.id)))


def find_supplier_price_list_by_reference(session: Session, value: str, limit: int = 100) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.reference == value).order_by(SupplierPriceList.id).limit(limit)))


def search_supplier_price_list_by_reference(session: Session, text: str, limit: int = 100) -> list[SupplierPriceList]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.reference.ilike(like)).order_by(SupplierPriceList.id).limit(limit)))


def list_supplier_price_list_valid_from_between(session: Session, start, end) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.valid_from >= start, SupplierPriceList.valid_from <= end).order_by(SupplierPriceList.valid_from)))


def list_supplier_price_list_valid_to_between(session: Session, start, end) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.valid_to >= start, SupplierPriceList.valid_to <= end).order_by(SupplierPriceList.valid_to)))


def find_supplier_price_list_by_currency(session: Session, value: str, limit: int = 100) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.currency == value).order_by(SupplierPriceList.id).limit(limit)))


def search_supplier_price_list_by_currency(session: Session, text: str, limit: int = 100) -> list[SupplierPriceList]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.currency.ilike(like)).order_by(SupplierPriceList.id).limit(limit)))


def list_supplier_price_list_imported_at_between(session: Session, start, end) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.imported_at >= start, SupplierPriceList.imported_at <= end).order_by(SupplierPriceList.imported_at)))


def list_supplier_price_list_created_at_between(session: Session, start, end) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.created_at >= start, SupplierPriceList.created_at <= end).order_by(SupplierPriceList.created_at)))


def find_supplier_price_list_by_created_by(session: Session, value: str, limit: int = 100) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.created_by == value).order_by(SupplierPriceList.id).limit(limit)))


def search_supplier_price_list_by_created_by(session: Session, text: str, limit: int = 100) -> list[SupplierPriceList]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.created_by.ilike(like)).order_by(SupplierPriceList.id).limit(limit)))


def list_supplier_price_list_updated_at_between(session: Session, start, end) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.updated_at >= start, SupplierPriceList.updated_at <= end).order_by(SupplierPriceList.updated_at)))


def find_supplier_price_list_by_updated_by(session: Session, value: str, limit: int = 100) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.updated_by == value).order_by(SupplierPriceList.id).limit(limit)))


def search_supplier_price_list_by_updated_by(session: Session, text: str, limit: int = 100) -> list[SupplierPriceList]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.updated_by.ilike(like)).order_by(SupplierPriceList.id).limit(limit)))


def find_supplier_price_list_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.notes_internal == value).order_by(SupplierPriceList.id).limit(limit)))


def search_supplier_price_list_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[SupplierPriceList]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.notes_internal.ilike(like)).order_by(SupplierPriceList.id).limit(limit)))


def find_supplier_price_list_by_external_ref(session: Session, value: str, limit: int = 100) -> list[SupplierPriceList]:
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.external_ref == value).order_by(SupplierPriceList.id).limit(limit)))


def search_supplier_price_list_by_external_ref(session: Session, text: str, limit: int = 100) -> list[SupplierPriceList]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(SupplierPriceList).where(SupplierPriceList.external_ref.ilike(like)).order_by(SupplierPriceList.id).limit(limit)))


# ---- part_compatibility

PART_COMPATIBILITY_FIELDS = {
    "part_id": "int",
    "manufacturer": "str",
    "model": "str",
    "notes": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_part_compatibility(session: Session, item_id: int) -> PartCompatibility:
    item = session.get(PartCompatibility, item_id)
    if item is None:
        raise NotFound(f"PartCompatibility {item_id} not found")
    return item


def list_part_compatibility(session: Session, limit: int = 100, offset: int = 0) -> list[PartCompatibility]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(PartCompatibility).order_by(PartCompatibility.id).limit(limit).offset(offset)))


def count_part_compatibility(session: Session) -> int:
    return session.scalar(select(func.count(PartCompatibility.id))) or 0


def save_part_compatibility(session: Session, **fields) -> PartCompatibility:
    unknown = set(fields) - set(PART_COMPATIBILITY_FIELDS)
    if unknown:
        raise BadField(f"PartCompatibility has no fields {sorted(unknown)}")
    item = PartCompatibility(**{k: _coerce(PART_COMPATIBILITY_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_part_compatibility(session: Session, item_id: int, **fields) -> PartCompatibility:
    item = get_part_compatibility(session, item_id)
    for key, value in fields.items():
        if key not in PART_COMPATIBILITY_FIELDS:
            raise BadField(f"PartCompatibility has no field {key}")
        setattr(item, key, _coerce(PART_COMPATIBILITY_FIELDS[key], value))
    session.flush()
    return item


def delete_part_compatibility(session: Session, item_id: int) -> None:
    session.delete(get_part_compatibility(session, item_id))
    session.flush()


def list_part_compatibility_for_part(session: Session, parent_id: int) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.part_id == parent_id).order_by(PartCompatibility.id)))


def find_part_compatibility_by_manufacturer(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.manufacturer == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_manufacturer(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.manufacturer.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


def find_part_compatibility_by_model(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.model == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_model(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.model.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


def find_part_compatibility_by_notes(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.notes == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_notes(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.notes.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


def list_part_compatibility_created_at_between(session: Session, start, end) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.created_at >= start, PartCompatibility.created_at <= end).order_by(PartCompatibility.created_at)))


def find_part_compatibility_by_created_by(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.created_by == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_created_by(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.created_by.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


def list_part_compatibility_updated_at_between(session: Session, start, end) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.updated_at >= start, PartCompatibility.updated_at <= end).order_by(PartCompatibility.updated_at)))


def find_part_compatibility_by_updated_by(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.updated_by == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_updated_by(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.updated_by.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


def find_part_compatibility_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.notes_internal == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.notes_internal.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


def find_part_compatibility_by_external_ref(session: Session, value: str, limit: int = 100) -> list[PartCompatibility]:
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.external_ref == value).order_by(PartCompatibility.id).limit(limit)))


def search_part_compatibility_by_external_ref(session: Session, text: str, limit: int = 100) -> list[PartCompatibility]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartCompatibility).where(PartCompatibility.external_ref.ilike(like)).order_by(PartCompatibility.id).limit(limit)))


# ---- stock_counts

STOCK_COUNT_FIELDS = {
    "warehouse": "str",
    "counted_by": "str",
    "started_at": "dt",
    "finished_at": "dt",
    "status": "str",
    "variance_value": "num",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_stock_count(session: Session, item_id: int) -> StockCount:
    item = session.get(StockCount, item_id)
    if item is None:
        raise NotFound(f"StockCount {item_id} not found")
    return item


def list_stock_count(session: Session, limit: int = 100, offset: int = 0) -> list[StockCount]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(StockCount).order_by(StockCount.id).limit(limit).offset(offset)))


def count_stock_count(session: Session) -> int:
    return session.scalar(select(func.count(StockCount.id))) or 0


def save_stock_count(session: Session, **fields) -> StockCount:
    unknown = set(fields) - set(STOCK_COUNT_FIELDS)
    if unknown:
        raise BadField(f"StockCount has no fields {sorted(unknown)}")
    item = StockCount(**{k: _coerce(STOCK_COUNT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_stock_count(session: Session, item_id: int, **fields) -> StockCount:
    item = get_stock_count(session, item_id)
    for key, value in fields.items():
        if key not in STOCK_COUNT_FIELDS:
            raise BadField(f"StockCount has no field {key}")
        setattr(item, key, _coerce(STOCK_COUNT_FIELDS[key], value))
    session.flush()
    return item


def delete_stock_count(session: Session, item_id: int) -> None:
    session.delete(get_stock_count(session, item_id))
    session.flush()


def find_stock_count_by_warehouse(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.warehouse == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_warehouse(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.warehouse.ilike(like)).order_by(StockCount.id).limit(limit)))


def find_stock_count_by_counted_by(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.counted_by == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_counted_by(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.counted_by.ilike(like)).order_by(StockCount.id).limit(limit)))


def list_stock_count_started_at_between(session: Session, start, end) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.started_at >= start, StockCount.started_at <= end).order_by(StockCount.started_at)))


def list_stock_count_finished_at_between(session: Session, start, end) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.finished_at >= start, StockCount.finished_at <= end).order_by(StockCount.finished_at)))


def find_stock_count_by_status(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.status == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_status(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.status.ilike(like)).order_by(StockCount.id).limit(limit)))


def list_stock_count_created_at_between(session: Session, start, end) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.created_at >= start, StockCount.created_at <= end).order_by(StockCount.created_at)))


def find_stock_count_by_created_by(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.created_by == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_created_by(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.created_by.ilike(like)).order_by(StockCount.id).limit(limit)))


def list_stock_count_updated_at_between(session: Session, start, end) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.updated_at >= start, StockCount.updated_at <= end).order_by(StockCount.updated_at)))


def find_stock_count_by_updated_by(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.updated_by == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_updated_by(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.updated_by.ilike(like)).order_by(StockCount.id).limit(limit)))


def find_stock_count_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.notes_internal == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.notes_internal.ilike(like)).order_by(StockCount.id).limit(limit)))


def find_stock_count_by_external_ref(session: Session, value: str, limit: int = 100) -> list[StockCount]:
    return list(session.scalars(select(StockCount).where(StockCount.external_ref == value).order_by(StockCount.id).limit(limit)))


def search_stock_count_by_external_ref(session: Session, text: str, limit: int = 100) -> list[StockCount]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCount).where(StockCount.external_ref.ilike(like)).order_by(StockCount.id).limit(limit)))


# ---- stock_count_lines

STOCK_COUNT_LINE_FIELDS = {
    "count_id": "int",
    "part_id": "int",
    "expected": "int",
    "counted": "int",
    "reason": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_stock_count_line(session: Session, item_id: int) -> StockCountLine:
    item = session.get(StockCountLine, item_id)
    if item is None:
        raise NotFound(f"StockCountLine {item_id} not found")
    return item


def list_stock_count_line(session: Session, limit: int = 100, offset: int = 0) -> list[StockCountLine]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(StockCountLine).order_by(StockCountLine.id).limit(limit).offset(offset)))


def count_stock_count_line(session: Session) -> int:
    return session.scalar(select(func.count(StockCountLine.id))) or 0


def save_stock_count_line(session: Session, **fields) -> StockCountLine:
    unknown = set(fields) - set(STOCK_COUNT_LINE_FIELDS)
    if unknown:
        raise BadField(f"StockCountLine has no fields {sorted(unknown)}")
    item = StockCountLine(**{k: _coerce(STOCK_COUNT_LINE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_stock_count_line(session: Session, item_id: int, **fields) -> StockCountLine:
    item = get_stock_count_line(session, item_id)
    for key, value in fields.items():
        if key not in STOCK_COUNT_LINE_FIELDS:
            raise BadField(f"StockCountLine has no field {key}")
        setattr(item, key, _coerce(STOCK_COUNT_LINE_FIELDS[key], value))
    session.flush()
    return item


def delete_stock_count_line(session: Session, item_id: int) -> None:
    session.delete(get_stock_count_line(session, item_id))
    session.flush()


def list_stock_count_line_for_count(session: Session, parent_id: int) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.count_id == parent_id).order_by(StockCountLine.id)))


def list_stock_count_line_for_part(session: Session, parent_id: int) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.part_id == parent_id).order_by(StockCountLine.id)))


def find_stock_count_line_by_reason(session: Session, value: str, limit: int = 100) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.reason == value).order_by(StockCountLine.id).limit(limit)))


def search_stock_count_line_by_reason(session: Session, text: str, limit: int = 100) -> list[StockCountLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCountLine).where(StockCountLine.reason.ilike(like)).order_by(StockCountLine.id).limit(limit)))


def list_stock_count_line_created_at_between(session: Session, start, end) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.created_at >= start, StockCountLine.created_at <= end).order_by(StockCountLine.created_at)))


def find_stock_count_line_by_created_by(session: Session, value: str, limit: int = 100) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.created_by == value).order_by(StockCountLine.id).limit(limit)))


def search_stock_count_line_by_created_by(session: Session, text: str, limit: int = 100) -> list[StockCountLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCountLine).where(StockCountLine.created_by.ilike(like)).order_by(StockCountLine.id).limit(limit)))


def list_stock_count_line_updated_at_between(session: Session, start, end) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.updated_at >= start, StockCountLine.updated_at <= end).order_by(StockCountLine.updated_at)))


def find_stock_count_line_by_updated_by(session: Session, value: str, limit: int = 100) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.updated_by == value).order_by(StockCountLine.id).limit(limit)))


def search_stock_count_line_by_updated_by(session: Session, text: str, limit: int = 100) -> list[StockCountLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCountLine).where(StockCountLine.updated_by.ilike(like)).order_by(StockCountLine.id).limit(limit)))


def find_stock_count_line_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.notes_internal == value).order_by(StockCountLine.id).limit(limit)))


def search_stock_count_line_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[StockCountLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCountLine).where(StockCountLine.notes_internal.ilike(like)).order_by(StockCountLine.id).limit(limit)))


def find_stock_count_line_by_external_ref(session: Session, value: str, limit: int = 100) -> list[StockCountLine]:
    return list(session.scalars(select(StockCountLine).where(StockCountLine.external_ref == value).order_by(StockCountLine.id).limit(limit)))


def search_stock_count_line_by_external_ref(session: Session, text: str, limit: int = 100) -> list[StockCountLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(StockCountLine).where(StockCountLine.external_ref.ilike(like)).order_by(StockCountLine.id).limit(limit)))


# ---- return_notes

RETURN_NOTE_FIELDS = {
    "reference": "str",
    "supplier_id": "int",
    "raised_by": "str",
    "raised_at": "dt",
    "status": "str",
    "credit_value": "num",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_return_note(session: Session, item_id: int) -> ReturnNote:
    item = session.get(ReturnNote, item_id)
    if item is None:
        raise NotFound(f"ReturnNote {item_id} not found")
    return item


def list_return_note(session: Session, limit: int = 100, offset: int = 0) -> list[ReturnNote]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(ReturnNote).order_by(ReturnNote.id).limit(limit).offset(offset)))


def count_return_note(session: Session) -> int:
    return session.scalar(select(func.count(ReturnNote.id))) or 0


def save_return_note(session: Session, **fields) -> ReturnNote:
    unknown = set(fields) - set(RETURN_NOTE_FIELDS)
    if unknown:
        raise BadField(f"ReturnNote has no fields {sorted(unknown)}")
    item = ReturnNote(**{k: _coerce(RETURN_NOTE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_return_note(session: Session, item_id: int, **fields) -> ReturnNote:
    item = get_return_note(session, item_id)
    for key, value in fields.items():
        if key not in RETURN_NOTE_FIELDS:
            raise BadField(f"ReturnNote has no field {key}")
        setattr(item, key, _coerce(RETURN_NOTE_FIELDS[key], value))
    session.flush()
    return item


def delete_return_note(session: Session, item_id: int) -> None:
    session.delete(get_return_note(session, item_id))
    session.flush()


def find_return_note_by_reference(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.reference == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_reference(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.reference.ilike(like)).order_by(ReturnNote.id).limit(limit)))


def list_return_note_for_supplier(session: Session, parent_id: int) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.supplier_id == parent_id).order_by(ReturnNote.id)))


def find_return_note_by_raised_by(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.raised_by == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_raised_by(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.raised_by.ilike(like)).order_by(ReturnNote.id).limit(limit)))


def list_return_note_raised_at_between(session: Session, start, end) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.raised_at >= start, ReturnNote.raised_at <= end).order_by(ReturnNote.raised_at)))


def find_return_note_by_status(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.status == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_status(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.status.ilike(like)).order_by(ReturnNote.id).limit(limit)))


def list_return_note_created_at_between(session: Session, start, end) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.created_at >= start, ReturnNote.created_at <= end).order_by(ReturnNote.created_at)))


def find_return_note_by_created_by(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.created_by == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_created_by(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.created_by.ilike(like)).order_by(ReturnNote.id).limit(limit)))


def list_return_note_updated_at_between(session: Session, start, end) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.updated_at >= start, ReturnNote.updated_at <= end).order_by(ReturnNote.updated_at)))


def find_return_note_by_updated_by(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.updated_by == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_updated_by(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.updated_by.ilike(like)).order_by(ReturnNote.id).limit(limit)))


def find_return_note_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.notes_internal == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.notes_internal.ilike(like)).order_by(ReturnNote.id).limit(limit)))


def find_return_note_by_external_ref(session: Session, value: str, limit: int = 100) -> list[ReturnNote]:
    return list(session.scalars(select(ReturnNote).where(ReturnNote.external_ref == value).order_by(ReturnNote.id).limit(limit)))


def search_return_note_by_external_ref(session: Session, text: str, limit: int = 100) -> list[ReturnNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnNote).where(ReturnNote.external_ref.ilike(like)).order_by(ReturnNote.id).limit(limit)))


# ---- return_lines

RETURN_LINE_FIELDS = {
    "return_id": "int",
    "part_id": "int",
    "quantity": "int",
    "reason": "str",
    "condition": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_return_line(session: Session, item_id: int) -> ReturnLine:
    item = session.get(ReturnLine, item_id)
    if item is None:
        raise NotFound(f"ReturnLine {item_id} not found")
    return item


def list_return_line(session: Session, limit: int = 100, offset: int = 0) -> list[ReturnLine]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(ReturnLine).order_by(ReturnLine.id).limit(limit).offset(offset)))


def count_return_line(session: Session) -> int:
    return session.scalar(select(func.count(ReturnLine.id))) or 0


def save_return_line(session: Session, **fields) -> ReturnLine:
    unknown = set(fields) - set(RETURN_LINE_FIELDS)
    if unknown:
        raise BadField(f"ReturnLine has no fields {sorted(unknown)}")
    item = ReturnLine(**{k: _coerce(RETURN_LINE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_return_line(session: Session, item_id: int, **fields) -> ReturnLine:
    item = get_return_line(session, item_id)
    for key, value in fields.items():
        if key not in RETURN_LINE_FIELDS:
            raise BadField(f"ReturnLine has no field {key}")
        setattr(item, key, _coerce(RETURN_LINE_FIELDS[key], value))
    session.flush()
    return item


def delete_return_line(session: Session, item_id: int) -> None:
    session.delete(get_return_line(session, item_id))
    session.flush()


def list_return_line_for_return(session: Session, parent_id: int) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.return_id == parent_id).order_by(ReturnLine.id)))


def list_return_line_for_part(session: Session, parent_id: int) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.part_id == parent_id).order_by(ReturnLine.id)))


def find_return_line_by_reason(session: Session, value: str, limit: int = 100) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.reason == value).order_by(ReturnLine.id).limit(limit)))


def search_return_line_by_reason(session: Session, text: str, limit: int = 100) -> list[ReturnLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnLine).where(ReturnLine.reason.ilike(like)).order_by(ReturnLine.id).limit(limit)))


def find_return_line_by_condition(session: Session, value: str, limit: int = 100) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.condition == value).order_by(ReturnLine.id).limit(limit)))


def search_return_line_by_condition(session: Session, text: str, limit: int = 100) -> list[ReturnLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnLine).where(ReturnLine.condition.ilike(like)).order_by(ReturnLine.id).limit(limit)))


def list_return_line_created_at_between(session: Session, start, end) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.created_at >= start, ReturnLine.created_at <= end).order_by(ReturnLine.created_at)))


def find_return_line_by_created_by(session: Session, value: str, limit: int = 100) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.created_by == value).order_by(ReturnLine.id).limit(limit)))


def search_return_line_by_created_by(session: Session, text: str, limit: int = 100) -> list[ReturnLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnLine).where(ReturnLine.created_by.ilike(like)).order_by(ReturnLine.id).limit(limit)))


def list_return_line_updated_at_between(session: Session, start, end) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.updated_at >= start, ReturnLine.updated_at <= end).order_by(ReturnLine.updated_at)))


def find_return_line_by_updated_by(session: Session, value: str, limit: int = 100) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.updated_by == value).order_by(ReturnLine.id).limit(limit)))


def search_return_line_by_updated_by(session: Session, text: str, limit: int = 100) -> list[ReturnLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnLine).where(ReturnLine.updated_by.ilike(like)).order_by(ReturnLine.id).limit(limit)))


def find_return_line_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.notes_internal == value).order_by(ReturnLine.id).limit(limit)))


def search_return_line_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[ReturnLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnLine).where(ReturnLine.notes_internal.ilike(like)).order_by(ReturnLine.id).limit(limit)))


def find_return_line_by_external_ref(session: Session, value: str, limit: int = 100) -> list[ReturnLine]:
    return list(session.scalars(select(ReturnLine).where(ReturnLine.external_ref == value).order_by(ReturnLine.id).limit(limit)))


def search_return_line_by_external_ref(session: Session, text: str, limit: int = 100) -> list[ReturnLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReturnLine).where(ReturnLine.external_ref.ilike(like)).order_by(ReturnLine.id).limit(limit)))


# ---- transfer_notes

TRANSFER_NOTE_FIELDS = {
    "reference": "str",
    "source": "str",
    "target": "str",
    "raised_by": "str",
    "raised_at": "dt",
    "received_at": "dt",
    "status": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_transfer_note(session: Session, item_id: int) -> TransferNote:
    item = session.get(TransferNote, item_id)
    if item is None:
        raise NotFound(f"TransferNote {item_id} not found")
    return item


def list_transfer_note(session: Session, limit: int = 100, offset: int = 0) -> list[TransferNote]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(TransferNote).order_by(TransferNote.id).limit(limit).offset(offset)))


def count_transfer_note(session: Session) -> int:
    return session.scalar(select(func.count(TransferNote.id))) or 0


def save_transfer_note(session: Session, **fields) -> TransferNote:
    unknown = set(fields) - set(TRANSFER_NOTE_FIELDS)
    if unknown:
        raise BadField(f"TransferNote has no fields {sorted(unknown)}")
    item = TransferNote(**{k: _coerce(TRANSFER_NOTE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_transfer_note(session: Session, item_id: int, **fields) -> TransferNote:
    item = get_transfer_note(session, item_id)
    for key, value in fields.items():
        if key not in TRANSFER_NOTE_FIELDS:
            raise BadField(f"TransferNote has no field {key}")
        setattr(item, key, _coerce(TRANSFER_NOTE_FIELDS[key], value))
    session.flush()
    return item


def delete_transfer_note(session: Session, item_id: int) -> None:
    session.delete(get_transfer_note(session, item_id))
    session.flush()


def find_transfer_note_by_reference(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.reference == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_reference(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.reference.ilike(like)).order_by(TransferNote.id).limit(limit)))


def find_transfer_note_by_source(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.source == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_source(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.source.ilike(like)).order_by(TransferNote.id).limit(limit)))


def find_transfer_note_by_target(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.target == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_target(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.target.ilike(like)).order_by(TransferNote.id).limit(limit)))


def find_transfer_note_by_raised_by(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.raised_by == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_raised_by(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.raised_by.ilike(like)).order_by(TransferNote.id).limit(limit)))


def list_transfer_note_raised_at_between(session: Session, start, end) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.raised_at >= start, TransferNote.raised_at <= end).order_by(TransferNote.raised_at)))


def list_transfer_note_received_at_between(session: Session, start, end) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.received_at >= start, TransferNote.received_at <= end).order_by(TransferNote.received_at)))


def find_transfer_note_by_status(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.status == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_status(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.status.ilike(like)).order_by(TransferNote.id).limit(limit)))


def list_transfer_note_created_at_between(session: Session, start, end) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.created_at >= start, TransferNote.created_at <= end).order_by(TransferNote.created_at)))


def find_transfer_note_by_created_by(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.created_by == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_created_by(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.created_by.ilike(like)).order_by(TransferNote.id).limit(limit)))


def list_transfer_note_updated_at_between(session: Session, start, end) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.updated_at >= start, TransferNote.updated_at <= end).order_by(TransferNote.updated_at)))


def find_transfer_note_by_updated_by(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.updated_by == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_updated_by(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.updated_by.ilike(like)).order_by(TransferNote.id).limit(limit)))


def find_transfer_note_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.notes_internal == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.notes_internal.ilike(like)).order_by(TransferNote.id).limit(limit)))


def find_transfer_note_by_external_ref(session: Session, value: str, limit: int = 100) -> list[TransferNote]:
    return list(session.scalars(select(TransferNote).where(TransferNote.external_ref == value).order_by(TransferNote.id).limit(limit)))


def search_transfer_note_by_external_ref(session: Session, text: str, limit: int = 100) -> list[TransferNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferNote).where(TransferNote.external_ref.ilike(like)).order_by(TransferNote.id).limit(limit)))


# ---- transfer_lines

TRANSFER_LINE_FIELDS = {
    "transfer_id": "int",
    "part_id": "int",
    "quantity": "int",
    "received_quantity": "int",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_transfer_line(session: Session, item_id: int) -> TransferLine:
    item = session.get(TransferLine, item_id)
    if item is None:
        raise NotFound(f"TransferLine {item_id} not found")
    return item


def list_transfer_line(session: Session, limit: int = 100, offset: int = 0) -> list[TransferLine]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(TransferLine).order_by(TransferLine.id).limit(limit).offset(offset)))


def count_transfer_line(session: Session) -> int:
    return session.scalar(select(func.count(TransferLine.id))) or 0


def save_transfer_line(session: Session, **fields) -> TransferLine:
    unknown = set(fields) - set(TRANSFER_LINE_FIELDS)
    if unknown:
        raise BadField(f"TransferLine has no fields {sorted(unknown)}")
    item = TransferLine(**{k: _coerce(TRANSFER_LINE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_transfer_line(session: Session, item_id: int, **fields) -> TransferLine:
    item = get_transfer_line(session, item_id)
    for key, value in fields.items():
        if key not in TRANSFER_LINE_FIELDS:
            raise BadField(f"TransferLine has no field {key}")
        setattr(item, key, _coerce(TRANSFER_LINE_FIELDS[key], value))
    session.flush()
    return item


def delete_transfer_line(session: Session, item_id: int) -> None:
    session.delete(get_transfer_line(session, item_id))
    session.flush()


def list_transfer_line_for_transfer(session: Session, parent_id: int) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.transfer_id == parent_id).order_by(TransferLine.id)))


def list_transfer_line_for_part(session: Session, parent_id: int) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.part_id == parent_id).order_by(TransferLine.id)))


def list_transfer_line_created_at_between(session: Session, start, end) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.created_at >= start, TransferLine.created_at <= end).order_by(TransferLine.created_at)))


def find_transfer_line_by_created_by(session: Session, value: str, limit: int = 100) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.created_by == value).order_by(TransferLine.id).limit(limit)))


def search_transfer_line_by_created_by(session: Session, text: str, limit: int = 100) -> list[TransferLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferLine).where(TransferLine.created_by.ilike(like)).order_by(TransferLine.id).limit(limit)))


def list_transfer_line_updated_at_between(session: Session, start, end) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.updated_at >= start, TransferLine.updated_at <= end).order_by(TransferLine.updated_at)))


def find_transfer_line_by_updated_by(session: Session, value: str, limit: int = 100) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.updated_by == value).order_by(TransferLine.id).limit(limit)))


def search_transfer_line_by_updated_by(session: Session, text: str, limit: int = 100) -> list[TransferLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferLine).where(TransferLine.updated_by.ilike(like)).order_by(TransferLine.id).limit(limit)))


def find_transfer_line_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.notes_internal == value).order_by(TransferLine.id).limit(limit)))


def search_transfer_line_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[TransferLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferLine).where(TransferLine.notes_internal.ilike(like)).order_by(TransferLine.id).limit(limit)))


def find_transfer_line_by_external_ref(session: Session, value: str, limit: int = 100) -> list[TransferLine]:
    return list(session.scalars(select(TransferLine).where(TransferLine.external_ref == value).order_by(TransferLine.id).limit(limit)))


def search_transfer_line_by_external_ref(session: Session, text: str, limit: int = 100) -> list[TransferLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(TransferLine).where(TransferLine.external_ref.ilike(like)).order_by(TransferLine.id).limit(limit)))


# ---- delivery_notes

DELIVERY_NOTE_FIELDS = {
    "reference": "str",
    "supplier_id": "int",
    "purchase_order_id": "int",
    "received_by": "str",
    "received_at": "dt",
    "warehouse": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_delivery_note(session: Session, item_id: int) -> DeliveryNote:
    item = session.get(DeliveryNote, item_id)
    if item is None:
        raise NotFound(f"DeliveryNote {item_id} not found")
    return item


def list_delivery_note(session: Session, limit: int = 100, offset: int = 0) -> list[DeliveryNote]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(DeliveryNote).order_by(DeliveryNote.id).limit(limit).offset(offset)))


def count_delivery_note(session: Session) -> int:
    return session.scalar(select(func.count(DeliveryNote.id))) or 0


def save_delivery_note(session: Session, **fields) -> DeliveryNote:
    unknown = set(fields) - set(DELIVERY_NOTE_FIELDS)
    if unknown:
        raise BadField(f"DeliveryNote has no fields {sorted(unknown)}")
    item = DeliveryNote(**{k: _coerce(DELIVERY_NOTE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_delivery_note(session: Session, item_id: int, **fields) -> DeliveryNote:
    item = get_delivery_note(session, item_id)
    for key, value in fields.items():
        if key not in DELIVERY_NOTE_FIELDS:
            raise BadField(f"DeliveryNote has no field {key}")
        setattr(item, key, _coerce(DELIVERY_NOTE_FIELDS[key], value))
    session.flush()
    return item


def delete_delivery_note(session: Session, item_id: int) -> None:
    session.delete(get_delivery_note(session, item_id))
    session.flush()


def find_delivery_note_by_reference(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.reference == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_reference(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.reference.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


def list_delivery_note_for_supplier(session: Session, parent_id: int) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.supplier_id == parent_id).order_by(DeliveryNote.id)))


def list_delivery_note_for_purchase_order(session: Session, parent_id: int) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.purchase_order_id == parent_id).order_by(DeliveryNote.id)))


def find_delivery_note_by_received_by(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.received_by == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_received_by(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.received_by.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


def list_delivery_note_received_at_between(session: Session, start, end) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.received_at >= start, DeliveryNote.received_at <= end).order_by(DeliveryNote.received_at)))


def find_delivery_note_by_warehouse(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.warehouse == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_warehouse(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.warehouse.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


def list_delivery_note_created_at_between(session: Session, start, end) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.created_at >= start, DeliveryNote.created_at <= end).order_by(DeliveryNote.created_at)))


def find_delivery_note_by_created_by(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.created_by == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_created_by(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.created_by.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


def list_delivery_note_updated_at_between(session: Session, start, end) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.updated_at >= start, DeliveryNote.updated_at <= end).order_by(DeliveryNote.updated_at)))


def find_delivery_note_by_updated_by(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.updated_by == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_updated_by(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.updated_by.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


def find_delivery_note_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.notes_internal == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.notes_internal.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


def find_delivery_note_by_external_ref(session: Session, value: str, limit: int = 100) -> list[DeliveryNote]:
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.external_ref == value).order_by(DeliveryNote.id).limit(limit)))


def search_delivery_note_by_external_ref(session: Session, text: str, limit: int = 100) -> list[DeliveryNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryNote).where(DeliveryNote.external_ref.ilike(like)).order_by(DeliveryNote.id).limit(limit)))


# ---- delivery_lines

DELIVERY_LINE_FIELDS = {
    "delivery_id": "int",
    "part_id": "int",
    "quantity": "int",
    "damaged": "int",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_delivery_line(session: Session, item_id: int) -> DeliveryLine:
    item = session.get(DeliveryLine, item_id)
    if item is None:
        raise NotFound(f"DeliveryLine {item_id} not found")
    return item


def list_delivery_line(session: Session, limit: int = 100, offset: int = 0) -> list[DeliveryLine]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(DeliveryLine).order_by(DeliveryLine.id).limit(limit).offset(offset)))


def count_delivery_line(session: Session) -> int:
    return session.scalar(select(func.count(DeliveryLine.id))) or 0


def save_delivery_line(session: Session, **fields) -> DeliveryLine:
    unknown = set(fields) - set(DELIVERY_LINE_FIELDS)
    if unknown:
        raise BadField(f"DeliveryLine has no fields {sorted(unknown)}")
    item = DeliveryLine(**{k: _coerce(DELIVERY_LINE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_delivery_line(session: Session, item_id: int, **fields) -> DeliveryLine:
    item = get_delivery_line(session, item_id)
    for key, value in fields.items():
        if key not in DELIVERY_LINE_FIELDS:
            raise BadField(f"DeliveryLine has no field {key}")
        setattr(item, key, _coerce(DELIVERY_LINE_FIELDS[key], value))
    session.flush()
    return item


def delete_delivery_line(session: Session, item_id: int) -> None:
    session.delete(get_delivery_line(session, item_id))
    session.flush()


def list_delivery_line_for_delivery(session: Session, parent_id: int) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.delivery_id == parent_id).order_by(DeliveryLine.id)))


def list_delivery_line_for_part(session: Session, parent_id: int) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.part_id == parent_id).order_by(DeliveryLine.id)))


def list_delivery_line_created_at_between(session: Session, start, end) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.created_at >= start, DeliveryLine.created_at <= end).order_by(DeliveryLine.created_at)))


def find_delivery_line_by_created_by(session: Session, value: str, limit: int = 100) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.created_by == value).order_by(DeliveryLine.id).limit(limit)))


def search_delivery_line_by_created_by(session: Session, text: str, limit: int = 100) -> list[DeliveryLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.created_by.ilike(like)).order_by(DeliveryLine.id).limit(limit)))


def list_delivery_line_updated_at_between(session: Session, start, end) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.updated_at >= start, DeliveryLine.updated_at <= end).order_by(DeliveryLine.updated_at)))


def find_delivery_line_by_updated_by(session: Session, value: str, limit: int = 100) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.updated_by == value).order_by(DeliveryLine.id).limit(limit)))


def search_delivery_line_by_updated_by(session: Session, text: str, limit: int = 100) -> list[DeliveryLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.updated_by.ilike(like)).order_by(DeliveryLine.id).limit(limit)))


def find_delivery_line_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.notes_internal == value).order_by(DeliveryLine.id).limit(limit)))


def search_delivery_line_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[DeliveryLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.notes_internal.ilike(like)).order_by(DeliveryLine.id).limit(limit)))


def find_delivery_line_by_external_ref(session: Session, value: str, limit: int = 100) -> list[DeliveryLine]:
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.external_ref == value).order_by(DeliveryLine.id).limit(limit)))


def search_delivery_line_by_external_ref(session: Session, text: str, limit: int = 100) -> list[DeliveryLine]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(DeliveryLine).where(DeliveryLine.external_ref.ilike(like)).order_by(DeliveryLine.id).limit(limit)))


# ---- part_images

PART_IMAGE_FIELDS = {
    "part_id": "int",
    "storage_key": "str",
    "content_type": "str",
    "width": "int",
    "height": "int",
    "uploaded_at": "dt",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_part_image(session: Session, item_id: int) -> PartImage:
    item = session.get(PartImage, item_id)
    if item is None:
        raise NotFound(f"PartImage {item_id} not found")
    return item


def list_part_image(session: Session, limit: int = 100, offset: int = 0) -> list[PartImage]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(PartImage).order_by(PartImage.id).limit(limit).offset(offset)))


def count_part_image(session: Session) -> int:
    return session.scalar(select(func.count(PartImage.id))) or 0


def save_part_image(session: Session, **fields) -> PartImage:
    unknown = set(fields) - set(PART_IMAGE_FIELDS)
    if unknown:
        raise BadField(f"PartImage has no fields {sorted(unknown)}")
    item = PartImage(**{k: _coerce(PART_IMAGE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_part_image(session: Session, item_id: int, **fields) -> PartImage:
    item = get_part_image(session, item_id)
    for key, value in fields.items():
        if key not in PART_IMAGE_FIELDS:
            raise BadField(f"PartImage has no field {key}")
        setattr(item, key, _coerce(PART_IMAGE_FIELDS[key], value))
    session.flush()
    return item


def delete_part_image(session: Session, item_id: int) -> None:
    session.delete(get_part_image(session, item_id))
    session.flush()


def list_part_image_for_part(session: Session, parent_id: int) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.part_id == parent_id).order_by(PartImage.id)))


def find_part_image_by_storage_key(session: Session, value: str, limit: int = 100) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.storage_key == value).order_by(PartImage.id).limit(limit)))


def search_part_image_by_storage_key(session: Session, text: str, limit: int = 100) -> list[PartImage]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartImage).where(PartImage.storage_key.ilike(like)).order_by(PartImage.id).limit(limit)))


def find_part_image_by_content_type(session: Session, value: str, limit: int = 100) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.content_type == value).order_by(PartImage.id).limit(limit)))


def search_part_image_by_content_type(session: Session, text: str, limit: int = 100) -> list[PartImage]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartImage).where(PartImage.content_type.ilike(like)).order_by(PartImage.id).limit(limit)))


def list_part_image_uploaded_at_between(session: Session, start, end) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.uploaded_at >= start, PartImage.uploaded_at <= end).order_by(PartImage.uploaded_at)))


def list_part_image_created_at_between(session: Session, start, end) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.created_at >= start, PartImage.created_at <= end).order_by(PartImage.created_at)))


def find_part_image_by_created_by(session: Session, value: str, limit: int = 100) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.created_by == value).order_by(PartImage.id).limit(limit)))


def search_part_image_by_created_by(session: Session, text: str, limit: int = 100) -> list[PartImage]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartImage).where(PartImage.created_by.ilike(like)).order_by(PartImage.id).limit(limit)))


def list_part_image_updated_at_between(session: Session, start, end) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.updated_at >= start, PartImage.updated_at <= end).order_by(PartImage.updated_at)))


def find_part_image_by_updated_by(session: Session, value: str, limit: int = 100) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.updated_by == value).order_by(PartImage.id).limit(limit)))


def search_part_image_by_updated_by(session: Session, text: str, limit: int = 100) -> list[PartImage]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartImage).where(PartImage.updated_by.ilike(like)).order_by(PartImage.id).limit(limit)))


def find_part_image_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.notes_internal == value).order_by(PartImage.id).limit(limit)))


def search_part_image_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[PartImage]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartImage).where(PartImage.notes_internal.ilike(like)).order_by(PartImage.id).limit(limit)))


def find_part_image_by_external_ref(session: Session, value: str, limit: int = 100) -> list[PartImage]:
    return list(session.scalars(select(PartImage).where(PartImage.external_ref == value).order_by(PartImage.id).limit(limit)))


def search_part_image_by_external_ref(session: Session, text: str, limit: int = 100) -> list[PartImage]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartImage).where(PartImage.external_ref.ilike(like)).order_by(PartImage.id).limit(limit)))


# ---- part_documents

PART_DOCUMENT_FIELDS = {
    "part_id": "int",
    "title": "str",
    "storage_key": "str",
    "doc_type": "str",
    "uploaded_at": "dt",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_part_document(session: Session, item_id: int) -> PartDocument:
    item = session.get(PartDocument, item_id)
    if item is None:
        raise NotFound(f"PartDocument {item_id} not found")
    return item


def list_part_document(session: Session, limit: int = 100, offset: int = 0) -> list[PartDocument]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(PartDocument).order_by(PartDocument.id).limit(limit).offset(offset)))


def count_part_document(session: Session) -> int:
    return session.scalar(select(func.count(PartDocument.id))) or 0


def save_part_document(session: Session, **fields) -> PartDocument:
    unknown = set(fields) - set(PART_DOCUMENT_FIELDS)
    if unknown:
        raise BadField(f"PartDocument has no fields {sorted(unknown)}")
    item = PartDocument(**{k: _coerce(PART_DOCUMENT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_part_document(session: Session, item_id: int, **fields) -> PartDocument:
    item = get_part_document(session, item_id)
    for key, value in fields.items():
        if key not in PART_DOCUMENT_FIELDS:
            raise BadField(f"PartDocument has no field {key}")
        setattr(item, key, _coerce(PART_DOCUMENT_FIELDS[key], value))
    session.flush()
    return item


def delete_part_document(session: Session, item_id: int) -> None:
    session.delete(get_part_document(session, item_id))
    session.flush()


def list_part_document_for_part(session: Session, parent_id: int) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.part_id == parent_id).order_by(PartDocument.id)))


def find_part_document_by_title(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.title == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_title(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.title.ilike(like)).order_by(PartDocument.id).limit(limit)))


def find_part_document_by_storage_key(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.storage_key == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_storage_key(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.storage_key.ilike(like)).order_by(PartDocument.id).limit(limit)))


def find_part_document_by_doc_type(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.doc_type == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_doc_type(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.doc_type.ilike(like)).order_by(PartDocument.id).limit(limit)))


def list_part_document_uploaded_at_between(session: Session, start, end) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.uploaded_at >= start, PartDocument.uploaded_at <= end).order_by(PartDocument.uploaded_at)))


def list_part_document_created_at_between(session: Session, start, end) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.created_at >= start, PartDocument.created_at <= end).order_by(PartDocument.created_at)))


def find_part_document_by_created_by(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.created_by == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_created_by(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.created_by.ilike(like)).order_by(PartDocument.id).limit(limit)))


def list_part_document_updated_at_between(session: Session, start, end) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.updated_at >= start, PartDocument.updated_at <= end).order_by(PartDocument.updated_at)))


def find_part_document_by_updated_by(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.updated_by == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_updated_by(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.updated_by.ilike(like)).order_by(PartDocument.id).limit(limit)))


def find_part_document_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.notes_internal == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.notes_internal.ilike(like)).order_by(PartDocument.id).limit(limit)))


def find_part_document_by_external_ref(session: Session, value: str, limit: int = 100) -> list[PartDocument]:
    return list(session.scalars(select(PartDocument).where(PartDocument.external_ref == value).order_by(PartDocument.id).limit(limit)))


def search_part_document_by_external_ref(session: Session, text: str, limit: int = 100) -> list[PartDocument]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PartDocument).where(PartDocument.external_ref.ilike(like)).order_by(PartDocument.id).limit(limit)))


# ---- category_rules

CATEGORY_RULE_FIELDS = {
    "category": "str",
    "markup_percent": "int",
    "reorder_threshold": "int",
    "hazardous": "bool",
    "needs_certificate": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_category_rule(session: Session, item_id: int) -> CategoryRule:
    item = session.get(CategoryRule, item_id)
    if item is None:
        raise NotFound(f"CategoryRule {item_id} not found")
    return item


def list_category_rule(session: Session, limit: int = 100, offset: int = 0) -> list[CategoryRule]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(CategoryRule).order_by(CategoryRule.id).limit(limit).offset(offset)))


def count_category_rule(session: Session) -> int:
    return session.scalar(select(func.count(CategoryRule.id))) or 0


def save_category_rule(session: Session, **fields) -> CategoryRule:
    unknown = set(fields) - set(CATEGORY_RULE_FIELDS)
    if unknown:
        raise BadField(f"CategoryRule has no fields {sorted(unknown)}")
    item = CategoryRule(**{k: _coerce(CATEGORY_RULE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_category_rule(session: Session, item_id: int, **fields) -> CategoryRule:
    item = get_category_rule(session, item_id)
    for key, value in fields.items():
        if key not in CATEGORY_RULE_FIELDS:
            raise BadField(f"CategoryRule has no field {key}")
        setattr(item, key, _coerce(CATEGORY_RULE_FIELDS[key], value))
    session.flush()
    return item


def delete_category_rule(session: Session, item_id: int) -> None:
    session.delete(get_category_rule(session, item_id))
    session.flush()


def find_category_rule_by_category(session: Session, value: str, limit: int = 100) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.category == value).order_by(CategoryRule.id).limit(limit)))


def search_category_rule_by_category(session: Session, text: str, limit: int = 100) -> list[CategoryRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CategoryRule).where(CategoryRule.category.ilike(like)).order_by(CategoryRule.id).limit(limit)))


def list_category_rule_where_hazardous(session: Session, flag: bool = True) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.hazardous.is_(flag)).order_by(CategoryRule.id)))


def list_category_rule_where_needs_certificate(session: Session, flag: bool = True) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.needs_certificate.is_(flag)).order_by(CategoryRule.id)))


def list_category_rule_created_at_between(session: Session, start, end) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.created_at >= start, CategoryRule.created_at <= end).order_by(CategoryRule.created_at)))


def find_category_rule_by_created_by(session: Session, value: str, limit: int = 100) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.created_by == value).order_by(CategoryRule.id).limit(limit)))


def search_category_rule_by_created_by(session: Session, text: str, limit: int = 100) -> list[CategoryRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CategoryRule).where(CategoryRule.created_by.ilike(like)).order_by(CategoryRule.id).limit(limit)))


def list_category_rule_updated_at_between(session: Session, start, end) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.updated_at >= start, CategoryRule.updated_at <= end).order_by(CategoryRule.updated_at)))


def find_category_rule_by_updated_by(session: Session, value: str, limit: int = 100) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.updated_by == value).order_by(CategoryRule.id).limit(limit)))


def search_category_rule_by_updated_by(session: Session, text: str, limit: int = 100) -> list[CategoryRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CategoryRule).where(CategoryRule.updated_by.ilike(like)).order_by(CategoryRule.id).limit(limit)))


def find_category_rule_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.notes_internal == value).order_by(CategoryRule.id).limit(limit)))


def search_category_rule_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[CategoryRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CategoryRule).where(CategoryRule.notes_internal.ilike(like)).order_by(CategoryRule.id).limit(limit)))


def find_category_rule_by_external_ref(session: Session, value: str, limit: int = 100) -> list[CategoryRule]:
    return list(session.scalars(select(CategoryRule).where(CategoryRule.external_ref == value).order_by(CategoryRule.id).limit(limit)))


def search_category_rule_by_external_ref(session: Session, text: str, limit: int = 100) -> list[CategoryRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CategoryRule).where(CategoryRule.external_ref.ilike(like)).order_by(CategoryRule.id).limit(limit)))


# ---- reorder_rules

REORDER_RULE_FIELDS = {
    "part_id": "int",
    "warehouse": "str",
    "min_level": "int",
    "max_level": "int",
    "lead_time_days": "int",
    "active": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_reorder_rule(session: Session, item_id: int) -> ReorderRule:
    item = session.get(ReorderRule, item_id)
    if item is None:
        raise NotFound(f"ReorderRule {item_id} not found")
    return item


def list_reorder_rule(session: Session, limit: int = 100, offset: int = 0) -> list[ReorderRule]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(ReorderRule).order_by(ReorderRule.id).limit(limit).offset(offset)))


def count_reorder_rule(session: Session) -> int:
    return session.scalar(select(func.count(ReorderRule.id))) or 0


def save_reorder_rule(session: Session, **fields) -> ReorderRule:
    unknown = set(fields) - set(REORDER_RULE_FIELDS)
    if unknown:
        raise BadField(f"ReorderRule has no fields {sorted(unknown)}")
    item = ReorderRule(**{k: _coerce(REORDER_RULE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_reorder_rule(session: Session, item_id: int, **fields) -> ReorderRule:
    item = get_reorder_rule(session, item_id)
    for key, value in fields.items():
        if key not in REORDER_RULE_FIELDS:
            raise BadField(f"ReorderRule has no field {key}")
        setattr(item, key, _coerce(REORDER_RULE_FIELDS[key], value))
    session.flush()
    return item


def delete_reorder_rule(session: Session, item_id: int) -> None:
    session.delete(get_reorder_rule(session, item_id))
    session.flush()


def list_reorder_rule_for_part(session: Session, parent_id: int) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.part_id == parent_id).order_by(ReorderRule.id)))


def find_reorder_rule_by_warehouse(session: Session, value: str, limit: int = 100) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.warehouse == value).order_by(ReorderRule.id).limit(limit)))


def search_reorder_rule_by_warehouse(session: Session, text: str, limit: int = 100) -> list[ReorderRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReorderRule).where(ReorderRule.warehouse.ilike(like)).order_by(ReorderRule.id).limit(limit)))


def list_reorder_rule_where_active(session: Session, flag: bool = True) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.active.is_(flag)).order_by(ReorderRule.id)))


def list_reorder_rule_created_at_between(session: Session, start, end) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.created_at >= start, ReorderRule.created_at <= end).order_by(ReorderRule.created_at)))


def find_reorder_rule_by_created_by(session: Session, value: str, limit: int = 100) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.created_by == value).order_by(ReorderRule.id).limit(limit)))


def search_reorder_rule_by_created_by(session: Session, text: str, limit: int = 100) -> list[ReorderRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReorderRule).where(ReorderRule.created_by.ilike(like)).order_by(ReorderRule.id).limit(limit)))


def list_reorder_rule_updated_at_between(session: Session, start, end) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.updated_at >= start, ReorderRule.updated_at <= end).order_by(ReorderRule.updated_at)))


def find_reorder_rule_by_updated_by(session: Session, value: str, limit: int = 100) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.updated_by == value).order_by(ReorderRule.id).limit(limit)))


def search_reorder_rule_by_updated_by(session: Session, text: str, limit: int = 100) -> list[ReorderRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReorderRule).where(ReorderRule.updated_by.ilike(like)).order_by(ReorderRule.id).limit(limit)))


def find_reorder_rule_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.notes_internal == value).order_by(ReorderRule.id).limit(limit)))


def search_reorder_rule_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[ReorderRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReorderRule).where(ReorderRule.notes_internal.ilike(like)).order_by(ReorderRule.id).limit(limit)))


def find_reorder_rule_by_external_ref(session: Session, value: str, limit: int = 100) -> list[ReorderRule]:
    return list(session.scalars(select(ReorderRule).where(ReorderRule.external_ref == value).order_by(ReorderRule.id).limit(limit)))


def search_reorder_rule_by_external_ref(session: Session, text: str, limit: int = 100) -> list[ReorderRule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ReorderRule).where(ReorderRule.external_ref.ilike(like)).order_by(ReorderRule.id).limit(limit)))


# ---- van_stock_checks

VAN_STOCK_CHECK_FIELDS = {
    "technician_email": "str",
    "checked_at": "dt",
    "items_checked": "int",
    "discrepancies": "int",
    "notes": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_van_stock_check(session: Session, item_id: int) -> VanStockCheck:
    item = session.get(VanStockCheck, item_id)
    if item is None:
        raise NotFound(f"VanStockCheck {item_id} not found")
    return item


def list_van_stock_check(session: Session, limit: int = 100, offset: int = 0) -> list[VanStockCheck]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(VanStockCheck).order_by(VanStockCheck.id).limit(limit).offset(offset)))


def count_van_stock_check(session: Session) -> int:
    return session.scalar(select(func.count(VanStockCheck.id))) or 0


def save_van_stock_check(session: Session, **fields) -> VanStockCheck:
    unknown = set(fields) - set(VAN_STOCK_CHECK_FIELDS)
    if unknown:
        raise BadField(f"VanStockCheck has no fields {sorted(unknown)}")
    item = VanStockCheck(**{k: _coerce(VAN_STOCK_CHECK_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_van_stock_check(session: Session, item_id: int, **fields) -> VanStockCheck:
    item = get_van_stock_check(session, item_id)
    for key, value in fields.items():
        if key not in VAN_STOCK_CHECK_FIELDS:
            raise BadField(f"VanStockCheck has no field {key}")
        setattr(item, key, _coerce(VAN_STOCK_CHECK_FIELDS[key], value))
    session.flush()
    return item


def delete_van_stock_check(session: Session, item_id: int) -> None:
    session.delete(get_van_stock_check(session, item_id))
    session.flush()


def find_van_stock_check_by_technician_email(session: Session, value: str, limit: int = 100) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.technician_email == value).order_by(VanStockCheck.id).limit(limit)))


def search_van_stock_check_by_technician_email(session: Session, text: str, limit: int = 100) -> list[VanStockCheck]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.technician_email.ilike(like)).order_by(VanStockCheck.id).limit(limit)))


def list_van_stock_check_checked_at_between(session: Session, start, end) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.checked_at >= start, VanStockCheck.checked_at <= end).order_by(VanStockCheck.checked_at)))


def find_van_stock_check_by_notes(session: Session, value: str, limit: int = 100) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.notes == value).order_by(VanStockCheck.id).limit(limit)))


def search_van_stock_check_by_notes(session: Session, text: str, limit: int = 100) -> list[VanStockCheck]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.notes.ilike(like)).order_by(VanStockCheck.id).limit(limit)))


def list_van_stock_check_created_at_between(session: Session, start, end) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.created_at >= start, VanStockCheck.created_at <= end).order_by(VanStockCheck.created_at)))


def find_van_stock_check_by_created_by(session: Session, value: str, limit: int = 100) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.created_by == value).order_by(VanStockCheck.id).limit(limit)))


def search_van_stock_check_by_created_by(session: Session, text: str, limit: int = 100) -> list[VanStockCheck]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.created_by.ilike(like)).order_by(VanStockCheck.id).limit(limit)))


def list_van_stock_check_updated_at_between(session: Session, start, end) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.updated_at >= start, VanStockCheck.updated_at <= end).order_by(VanStockCheck.updated_at)))


def find_van_stock_check_by_updated_by(session: Session, value: str, limit: int = 100) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.updated_by == value).order_by(VanStockCheck.id).limit(limit)))


def search_van_stock_check_by_updated_by(session: Session, text: str, limit: int = 100) -> list[VanStockCheck]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.updated_by.ilike(like)).order_by(VanStockCheck.id).limit(limit)))


def find_van_stock_check_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.notes_internal == value).order_by(VanStockCheck.id).limit(limit)))


def search_van_stock_check_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[VanStockCheck]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.notes_internal.ilike(like)).order_by(VanStockCheck.id).limit(limit)))


def find_van_stock_check_by_external_ref(session: Session, value: str, limit: int = 100) -> list[VanStockCheck]:
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.external_ref == value).order_by(VanStockCheck.id).limit(limit)))


def search_van_stock_check_by_external_ref(session: Session, text: str, limit: int = 100) -> list[VanStockCheck]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanStockCheck).where(VanStockCheck.external_ref.ilike(like)).order_by(VanStockCheck.id).limit(limit)))


# ---- kits

KIT_FIELDS = {
    "code": "str",
    "name": "str",
    "category": "str",
    "active": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_kit(session: Session, item_id: int) -> Kit:
    item = session.get(Kit, item_id)
    if item is None:
        raise NotFound(f"Kit {item_id} not found")
    return item


def list_kit(session: Session, limit: int = 100, offset: int = 0) -> list[Kit]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Kit).order_by(Kit.id).limit(limit).offset(offset)))


def count_kit(session: Session) -> int:
    return session.scalar(select(func.count(Kit.id))) or 0


def save_kit(session: Session, **fields) -> Kit:
    unknown = set(fields) - set(KIT_FIELDS)
    if unknown:
        raise BadField(f"Kit has no fields {sorted(unknown)}")
    item = Kit(**{k: _coerce(KIT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_kit(session: Session, item_id: int, **fields) -> Kit:
    item = get_kit(session, item_id)
    for key, value in fields.items():
        if key not in KIT_FIELDS:
            raise BadField(f"Kit has no field {key}")
        setattr(item, key, _coerce(KIT_FIELDS[key], value))
    session.flush()
    return item


def delete_kit(session: Session, item_id: int) -> None:
    session.delete(get_kit(session, item_id))
    session.flush()


def find_kit_by_code(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.code == value).order_by(Kit.id).limit(limit)))


def search_kit_by_code(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.code.ilike(like)).order_by(Kit.id).limit(limit)))


def find_kit_by_name(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.name == value).order_by(Kit.id).limit(limit)))


def search_kit_by_name(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.name.ilike(like)).order_by(Kit.id).limit(limit)))


def find_kit_by_category(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.category == value).order_by(Kit.id).limit(limit)))


def search_kit_by_category(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.category.ilike(like)).order_by(Kit.id).limit(limit)))


def list_kit_where_active(session: Session, flag: bool = True) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.active.is_(flag)).order_by(Kit.id)))


def list_kit_created_at_between(session: Session, start, end) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.created_at >= start, Kit.created_at <= end).order_by(Kit.created_at)))


def find_kit_by_created_by(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.created_by == value).order_by(Kit.id).limit(limit)))


def search_kit_by_created_by(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.created_by.ilike(like)).order_by(Kit.id).limit(limit)))


def list_kit_updated_at_between(session: Session, start, end) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.updated_at >= start, Kit.updated_at <= end).order_by(Kit.updated_at)))


def find_kit_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.updated_by == value).order_by(Kit.id).limit(limit)))


def search_kit_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.updated_by.ilike(like)).order_by(Kit.id).limit(limit)))


def find_kit_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.notes_internal == value).order_by(Kit.id).limit(limit)))


def search_kit_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.notes_internal.ilike(like)).order_by(Kit.id).limit(limit)))


def find_kit_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Kit]:
    return list(session.scalars(select(Kit).where(Kit.external_ref == value).order_by(Kit.id).limit(limit)))


def search_kit_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Kit]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Kit).where(Kit.external_ref.ilike(like)).order_by(Kit.id).limit(limit)))


# ---- kit_components

KIT_COMPONENT_FIELDS = {
    "kit_id": "int",
    "part_id": "int",
    "quantity": "int",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_kit_component(session: Session, item_id: int) -> KitComponent:
    item = session.get(KitComponent, item_id)
    if item is None:
        raise NotFound(f"KitComponent {item_id} not found")
    return item


def list_kit_component(session: Session, limit: int = 100, offset: int = 0) -> list[KitComponent]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(KitComponent).order_by(KitComponent.id).limit(limit).offset(offset)))


def count_kit_component(session: Session) -> int:
    return session.scalar(select(func.count(KitComponent.id))) or 0


def save_kit_component(session: Session, **fields) -> KitComponent:
    unknown = set(fields) - set(KIT_COMPONENT_FIELDS)
    if unknown:
        raise BadField(f"KitComponent has no fields {sorted(unknown)}")
    item = KitComponent(**{k: _coerce(KIT_COMPONENT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_kit_component(session: Session, item_id: int, **fields) -> KitComponent:
    item = get_kit_component(session, item_id)
    for key, value in fields.items():
        if key not in KIT_COMPONENT_FIELDS:
            raise BadField(f"KitComponent has no field {key}")
        setattr(item, key, _coerce(KIT_COMPONENT_FIELDS[key], value))
    session.flush()
    return item


def delete_kit_component(session: Session, item_id: int) -> None:
    session.delete(get_kit_component(session, item_id))
    session.flush()


def list_kit_component_for_kit(session: Session, parent_id: int) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.kit_id == parent_id).order_by(KitComponent.id)))


def list_kit_component_for_part(session: Session, parent_id: int) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.part_id == parent_id).order_by(KitComponent.id)))


def list_kit_component_created_at_between(session: Session, start, end) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.created_at >= start, KitComponent.created_at <= end).order_by(KitComponent.created_at)))


def find_kit_component_by_created_by(session: Session, value: str, limit: int = 100) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.created_by == value).order_by(KitComponent.id).limit(limit)))


def search_kit_component_by_created_by(session: Session, text: str, limit: int = 100) -> list[KitComponent]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(KitComponent).where(KitComponent.created_by.ilike(like)).order_by(KitComponent.id).limit(limit)))


def list_kit_component_updated_at_between(session: Session, start, end) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.updated_at >= start, KitComponent.updated_at <= end).order_by(KitComponent.updated_at)))


def find_kit_component_by_updated_by(session: Session, value: str, limit: int = 100) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.updated_by == value).order_by(KitComponent.id).limit(limit)))


def search_kit_component_by_updated_by(session: Session, text: str, limit: int = 100) -> list[KitComponent]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(KitComponent).where(KitComponent.updated_by.ilike(like)).order_by(KitComponent.id).limit(limit)))


def find_kit_component_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.notes_internal == value).order_by(KitComponent.id).limit(limit)))


def search_kit_component_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[KitComponent]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(KitComponent).where(KitComponent.notes_internal.ilike(like)).order_by(KitComponent.id).limit(limit)))


def find_kit_component_by_external_ref(session: Session, value: str, limit: int = 100) -> list[KitComponent]:
    return list(session.scalars(select(KitComponent).where(KitComponent.external_ref == value).order_by(KitComponent.id).limit(limit)))


def search_kit_component_by_external_ref(session: Session, text: str, limit: int = 100) -> list[KitComponent]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(KitComponent).where(KitComponent.external_ref.ilike(like)).order_by(KitComponent.id).limit(limit)))


# ---- audit_log

AUDIT_LOG_FIELDS = {
    "entity": "str",
    "entity_id": "int",
    "action": "str",
    "actor": "str",
    "at": "dt",
    "detail": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_audit_log(session: Session, item_id: int) -> AuditLog:
    item = session.get(AuditLog, item_id)
    if item is None:
        raise NotFound(f"AuditLog {item_id} not found")
    return item


def list_audit_log(session: Session, limit: int = 100, offset: int = 0) -> list[AuditLog]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(AuditLog).order_by(AuditLog.id).limit(limit).offset(offset)))


def count_audit_log(session: Session) -> int:
    return session.scalar(select(func.count(AuditLog.id))) or 0


def save_audit_log(session: Session, **fields) -> AuditLog:
    unknown = set(fields) - set(AUDIT_LOG_FIELDS)
    if unknown:
        raise BadField(f"AuditLog has no fields {sorted(unknown)}")
    item = AuditLog(**{k: _coerce(AUDIT_LOG_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_audit_log(session: Session, item_id: int, **fields) -> AuditLog:
    item = get_audit_log(session, item_id)
    for key, value in fields.items():
        if key not in AUDIT_LOG_FIELDS:
            raise BadField(f"AuditLog has no field {key}")
        setattr(item, key, _coerce(AUDIT_LOG_FIELDS[key], value))
    session.flush()
    return item


def delete_audit_log(session: Session, item_id: int) -> None:
    session.delete(get_audit_log(session, item_id))
    session.flush()


def find_audit_log_by_entity(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.entity == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_entity(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.entity.ilike(like)).order_by(AuditLog.id).limit(limit)))


def find_audit_log_by_action(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.action == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_action(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.action.ilike(like)).order_by(AuditLog.id).limit(limit)))


def find_audit_log_by_actor(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.actor == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_actor(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.actor.ilike(like)).order_by(AuditLog.id).limit(limit)))


def list_audit_log_at_between(session: Session, start, end) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.at >= start, AuditLog.at <= end).order_by(AuditLog.at)))


def find_audit_log_by_detail(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.detail == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_detail(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.detail.ilike(like)).order_by(AuditLog.id).limit(limit)))


def list_audit_log_created_at_between(session: Session, start, end) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.created_at >= start, AuditLog.created_at <= end).order_by(AuditLog.created_at)))


def find_audit_log_by_created_by(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.created_by == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_created_by(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.created_by.ilike(like)).order_by(AuditLog.id).limit(limit)))


def list_audit_log_updated_at_between(session: Session, start, end) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.updated_at >= start, AuditLog.updated_at <= end).order_by(AuditLog.updated_at)))


def find_audit_log_by_updated_by(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.updated_by == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_updated_by(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.updated_by.ilike(like)).order_by(AuditLog.id).limit(limit)))


def find_audit_log_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.notes_internal == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.notes_internal.ilike(like)).order_by(AuditLog.id).limit(limit)))


def find_audit_log_by_external_ref(session: Session, value: str, limit: int = 100) -> list[AuditLog]:
    return list(session.scalars(select(AuditLog).where(AuditLog.external_ref == value).order_by(AuditLog.id).limit(limit)))


def search_audit_log_by_external_ref(session: Session, text: str, limit: int = 100) -> list[AuditLog]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(AuditLog).where(AuditLog.external_ref.ilike(like)).order_by(AuditLog.id).limit(limit)))


# ---- manufacturers

MANUFACTURER_FIELDS = {
    "code": "str",
    "name": "str",
    "website": "str",
    "support_phone": "str",
    "active": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_manufacturer(session: Session, item_id: int) -> Manufacturer:
    item = session.get(Manufacturer, item_id)
    if item is None:
        raise NotFound(f"Manufacturer {item_id} not found")
    return item


def list_manufacturer(session: Session, limit: int = 100, offset: int = 0) -> list[Manufacturer]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Manufacturer).order_by(Manufacturer.id).limit(limit).offset(offset)))


def count_manufacturer(session: Session) -> int:
    return session.scalar(select(func.count(Manufacturer.id))) or 0


def save_manufacturer(session: Session, **fields) -> Manufacturer:
    unknown = set(fields) - set(MANUFACTURER_FIELDS)
    if unknown:
        raise BadField(f"Manufacturer has no fields {sorted(unknown)}")
    item = Manufacturer(**{k: _coerce(MANUFACTURER_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_manufacturer(session: Session, item_id: int, **fields) -> Manufacturer:
    item = get_manufacturer(session, item_id)
    for key, value in fields.items():
        if key not in MANUFACTURER_FIELDS:
            raise BadField(f"Manufacturer has no field {key}")
        setattr(item, key, _coerce(MANUFACTURER_FIELDS[key], value))
    session.flush()
    return item


def delete_manufacturer(session: Session, item_id: int) -> None:
    session.delete(get_manufacturer(session, item_id))
    session.flush()


def find_manufacturer_by_code(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.code == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_code(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.code.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def find_manufacturer_by_name(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.name == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_name(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.name.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def find_manufacturer_by_website(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.website == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_website(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.website.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def find_manufacturer_by_support_phone(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.support_phone == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_support_phone(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.support_phone.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def list_manufacturer_where_active(session: Session, flag: bool = True) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.active.is_(flag)).order_by(Manufacturer.id)))


def list_manufacturer_created_at_between(session: Session, start, end) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.created_at >= start, Manufacturer.created_at <= end).order_by(Manufacturer.created_at)))


def find_manufacturer_by_created_by(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.created_by == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_created_by(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.created_by.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def list_manufacturer_updated_at_between(session: Session, start, end) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.updated_at >= start, Manufacturer.updated_at <= end).order_by(Manufacturer.updated_at)))


def find_manufacturer_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.updated_by == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.updated_by.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def find_manufacturer_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.notes_internal == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.notes_internal.ilike(like)).order_by(Manufacturer.id).limit(limit)))


def find_manufacturer_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Manufacturer]:
    return list(session.scalars(select(Manufacturer).where(Manufacturer.external_ref == value).order_by(Manufacturer.id).limit(limit)))


def search_manufacturer_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Manufacturer]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Manufacturer).where(Manufacturer.external_ref.ilike(like)).order_by(Manufacturer.id).limit(limit)))


# ---- equipment_models

EQUIPMENT_MODEL_FIELDS = {
    "manufacturer_id": "int",
    "model_code": "str",
    "description": "str",
    "category": "str",
    "released_year": "int",
    "discontinued": "bool",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_equipment_model(session: Session, item_id: int) -> EquipmentModel:
    item = session.get(EquipmentModel, item_id)
    if item is None:
        raise NotFound(f"EquipmentModel {item_id} not found")
    return item


def list_equipment_model(session: Session, limit: int = 100, offset: int = 0) -> list[EquipmentModel]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(EquipmentModel).order_by(EquipmentModel.id).limit(limit).offset(offset)))


def count_equipment_model(session: Session) -> int:
    return session.scalar(select(func.count(EquipmentModel.id))) or 0


def save_equipment_model(session: Session, **fields) -> EquipmentModel:
    unknown = set(fields) - set(EQUIPMENT_MODEL_FIELDS)
    if unknown:
        raise BadField(f"EquipmentModel has no fields {sorted(unknown)}")
    item = EquipmentModel(**{k: _coerce(EQUIPMENT_MODEL_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_equipment_model(session: Session, item_id: int, **fields) -> EquipmentModel:
    item = get_equipment_model(session, item_id)
    for key, value in fields.items():
        if key not in EQUIPMENT_MODEL_FIELDS:
            raise BadField(f"EquipmentModel has no field {key}")
        setattr(item, key, _coerce(EQUIPMENT_MODEL_FIELDS[key], value))
    session.flush()
    return item


def delete_equipment_model(session: Session, item_id: int) -> None:
    session.delete(get_equipment_model(session, item_id))
    session.flush()


def list_equipment_model_for_manufacturer(session: Session, parent_id: int) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.manufacturer_id == parent_id).order_by(EquipmentModel.id)))


def find_equipment_model_by_model_code(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.model_code == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_model_code(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.model_code.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


def find_equipment_model_by_description(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.description == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_description(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.description.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


def find_equipment_model_by_category(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.category == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_category(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.category.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


def list_equipment_model_where_discontinued(session: Session, flag: bool = True) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.discontinued.is_(flag)).order_by(EquipmentModel.id)))


def list_equipment_model_created_at_between(session: Session, start, end) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.created_at >= start, EquipmentModel.created_at <= end).order_by(EquipmentModel.created_at)))


def find_equipment_model_by_created_by(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.created_by == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_created_by(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.created_by.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


def list_equipment_model_updated_at_between(session: Session, start, end) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.updated_at >= start, EquipmentModel.updated_at <= end).order_by(EquipmentModel.updated_at)))


def find_equipment_model_by_updated_by(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.updated_by == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_updated_by(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.updated_by.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


def find_equipment_model_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.notes_internal == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.notes_internal.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


def find_equipment_model_by_external_ref(session: Session, value: str, limit: int = 100) -> list[EquipmentModel]:
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.external_ref == value).order_by(EquipmentModel.id).limit(limit)))


def search_equipment_model_by_external_ref(session: Session, text: str, limit: int = 100) -> list[EquipmentModel]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(EquipmentModel).where(EquipmentModel.external_ref.ilike(like)).order_by(EquipmentModel.id).limit(limit)))


# ---- substitutes

SUBSTITUTE_FIELDS = {
    "part_id": "int",
    "substitute_part_id": "int",
    "reason": "str",
    "approved_by": "str",
    "approved_at": "dt",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_substitute(session: Session, item_id: int) -> Substitute:
    item = session.get(Substitute, item_id)
    if item is None:
        raise NotFound(f"Substitute {item_id} not found")
    return item


def list_substitute(session: Session, limit: int = 100, offset: int = 0) -> list[Substitute]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Substitute).order_by(Substitute.id).limit(limit).offset(offset)))


def count_substitute(session: Session) -> int:
    return session.scalar(select(func.count(Substitute.id))) or 0


def save_substitute(session: Session, **fields) -> Substitute:
    unknown = set(fields) - set(SUBSTITUTE_FIELDS)
    if unknown:
        raise BadField(f"Substitute has no fields {sorted(unknown)}")
    item = Substitute(**{k: _coerce(SUBSTITUTE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_substitute(session: Session, item_id: int, **fields) -> Substitute:
    item = get_substitute(session, item_id)
    for key, value in fields.items():
        if key not in SUBSTITUTE_FIELDS:
            raise BadField(f"Substitute has no field {key}")
        setattr(item, key, _coerce(SUBSTITUTE_FIELDS[key], value))
    session.flush()
    return item


def delete_substitute(session: Session, item_id: int) -> None:
    session.delete(get_substitute(session, item_id))
    session.flush()


def list_substitute_for_part(session: Session, parent_id: int) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.part_id == parent_id).order_by(Substitute.id)))


def list_substitute_for_substitute_part(session: Session, parent_id: int) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.substitute_part_id == parent_id).order_by(Substitute.id)))


def find_substitute_by_reason(session: Session, value: str, limit: int = 100) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.reason == value).order_by(Substitute.id).limit(limit)))


def search_substitute_by_reason(session: Session, text: str, limit: int = 100) -> list[Substitute]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Substitute).where(Substitute.reason.ilike(like)).order_by(Substitute.id).limit(limit)))


def find_substitute_by_approved_by(session: Session, value: str, limit: int = 100) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.approved_by == value).order_by(Substitute.id).limit(limit)))


def search_substitute_by_approved_by(session: Session, text: str, limit: int = 100) -> list[Substitute]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Substitute).where(Substitute.approved_by.ilike(like)).order_by(Substitute.id).limit(limit)))


def list_substitute_approved_at_between(session: Session, start, end) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.approved_at >= start, Substitute.approved_at <= end).order_by(Substitute.approved_at)))


def list_substitute_created_at_between(session: Session, start, end) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.created_at >= start, Substitute.created_at <= end).order_by(Substitute.created_at)))


def find_substitute_by_created_by(session: Session, value: str, limit: int = 100) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.created_by == value).order_by(Substitute.id).limit(limit)))


def search_substitute_by_created_by(session: Session, text: str, limit: int = 100) -> list[Substitute]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Substitute).where(Substitute.created_by.ilike(like)).order_by(Substitute.id).limit(limit)))


def list_substitute_updated_at_between(session: Session, start, end) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.updated_at >= start, Substitute.updated_at <= end).order_by(Substitute.updated_at)))


def find_substitute_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.updated_by == value).order_by(Substitute.id).limit(limit)))


def search_substitute_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Substitute]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Substitute).where(Substitute.updated_by.ilike(like)).order_by(Substitute.id).limit(limit)))


def find_substitute_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.notes_internal == value).order_by(Substitute.id).limit(limit)))


def search_substitute_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Substitute]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Substitute).where(Substitute.notes_internal.ilike(like)).order_by(Substitute.id).limit(limit)))


def find_substitute_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Substitute]:
    return list(session.scalars(select(Substitute).where(Substitute.external_ref == value).order_by(Substitute.id).limit(limit)))


def search_substitute_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Substitute]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Substitute).where(Substitute.external_ref.ilike(like)).order_by(Substitute.id).limit(limit)))


# ---- backorders

BACKORDER_FIELDS = {
    "part_id": "int",
    "reference": "str",
    "quantity": "int",
    "expected_on": "date",
    "status": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_backorder(session: Session, item_id: int) -> Backorder:
    item = session.get(Backorder, item_id)
    if item is None:
        raise NotFound(f"Backorder {item_id} not found")
    return item


def list_backorder(session: Session, limit: int = 100, offset: int = 0) -> list[Backorder]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Backorder).order_by(Backorder.id).limit(limit).offset(offset)))


def count_backorder(session: Session) -> int:
    return session.scalar(select(func.count(Backorder.id))) or 0


def save_backorder(session: Session, **fields) -> Backorder:
    unknown = set(fields) - set(BACKORDER_FIELDS)
    if unknown:
        raise BadField(f"Backorder has no fields {sorted(unknown)}")
    item = Backorder(**{k: _coerce(BACKORDER_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_backorder(session: Session, item_id: int, **fields) -> Backorder:
    item = get_backorder(session, item_id)
    for key, value in fields.items():
        if key not in BACKORDER_FIELDS:
            raise BadField(f"Backorder has no field {key}")
        setattr(item, key, _coerce(BACKORDER_FIELDS[key], value))
    session.flush()
    return item


def delete_backorder(session: Session, item_id: int) -> None:
    session.delete(get_backorder(session, item_id))
    session.flush()


def list_backorder_for_part(session: Session, parent_id: int) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.part_id == parent_id).order_by(Backorder.id)))


def find_backorder_by_reference(session: Session, value: str, limit: int = 100) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.reference == value).order_by(Backorder.id).limit(limit)))


def search_backorder_by_reference(session: Session, text: str, limit: int = 100) -> list[Backorder]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Backorder).where(Backorder.reference.ilike(like)).order_by(Backorder.id).limit(limit)))


def list_backorder_expected_on_between(session: Session, start, end) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.expected_on >= start, Backorder.expected_on <= end).order_by(Backorder.expected_on)))


def find_backorder_by_status(session: Session, value: str, limit: int = 100) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.status == value).order_by(Backorder.id).limit(limit)))


def search_backorder_by_status(session: Session, text: str, limit: int = 100) -> list[Backorder]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Backorder).where(Backorder.status.ilike(like)).order_by(Backorder.id).limit(limit)))


def list_backorder_created_at_between(session: Session, start, end) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.created_at >= start, Backorder.created_at <= end).order_by(Backorder.created_at)))


def find_backorder_by_created_by(session: Session, value: str, limit: int = 100) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.created_by == value).order_by(Backorder.id).limit(limit)))


def search_backorder_by_created_by(session: Session, text: str, limit: int = 100) -> list[Backorder]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Backorder).where(Backorder.created_by.ilike(like)).order_by(Backorder.id).limit(limit)))


def list_backorder_updated_at_between(session: Session, start, end) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.updated_at >= start, Backorder.updated_at <= end).order_by(Backorder.updated_at)))


def find_backorder_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.updated_by == value).order_by(Backorder.id).limit(limit)))


def search_backorder_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Backorder]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Backorder).where(Backorder.updated_by.ilike(like)).order_by(Backorder.id).limit(limit)))


def find_backorder_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.notes_internal == value).order_by(Backorder.id).limit(limit)))


def search_backorder_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Backorder]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Backorder).where(Backorder.notes_internal.ilike(like)).order_by(Backorder.id).limit(limit)))


def find_backorder_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Backorder]:
    return list(session.scalars(select(Backorder).where(Backorder.external_ref == value).order_by(Backorder.id).limit(limit)))


def search_backorder_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Backorder]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Backorder).where(Backorder.external_ref.ilike(like)).order_by(Backorder.id).limit(limit)))


# ---- van_assignments

VAN_ASSIGNMENT_FIELDS = {
    "technician_email": "str",
    "van_registration": "str",
    "warehouse": "str",
    "assigned_on": "date",
    "returned_on": "date",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_van_assignment(session: Session, item_id: int) -> VanAssignment:
    item = session.get(VanAssignment, item_id)
    if item is None:
        raise NotFound(f"VanAssignment {item_id} not found")
    return item


def list_van_assignment(session: Session, limit: int = 100, offset: int = 0) -> list[VanAssignment]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(VanAssignment).order_by(VanAssignment.id).limit(limit).offset(offset)))


def count_van_assignment(session: Session) -> int:
    return session.scalar(select(func.count(VanAssignment.id))) or 0


def save_van_assignment(session: Session, **fields) -> VanAssignment:
    unknown = set(fields) - set(VAN_ASSIGNMENT_FIELDS)
    if unknown:
        raise BadField(f"VanAssignment has no fields {sorted(unknown)}")
    item = VanAssignment(**{k: _coerce(VAN_ASSIGNMENT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_van_assignment(session: Session, item_id: int, **fields) -> VanAssignment:
    item = get_van_assignment(session, item_id)
    for key, value in fields.items():
        if key not in VAN_ASSIGNMENT_FIELDS:
            raise BadField(f"VanAssignment has no field {key}")
        setattr(item, key, _coerce(VAN_ASSIGNMENT_FIELDS[key], value))
    session.flush()
    return item


def delete_van_assignment(session: Session, item_id: int) -> None:
    session.delete(get_van_assignment(session, item_id))
    session.flush()


def find_van_assignment_by_technician_email(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.technician_email == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_technician_email(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.technician_email.ilike(like)).order_by(VanAssignment.id).limit(limit)))


def find_van_assignment_by_van_registration(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.van_registration == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_van_registration(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.van_registration.ilike(like)).order_by(VanAssignment.id).limit(limit)))


def find_van_assignment_by_warehouse(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.warehouse == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_warehouse(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.warehouse.ilike(like)).order_by(VanAssignment.id).limit(limit)))


def list_van_assignment_assigned_on_between(session: Session, start, end) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.assigned_on >= start, VanAssignment.assigned_on <= end).order_by(VanAssignment.assigned_on)))


def list_van_assignment_returned_on_between(session: Session, start, end) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.returned_on >= start, VanAssignment.returned_on <= end).order_by(VanAssignment.returned_on)))


def list_van_assignment_created_at_between(session: Session, start, end) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.created_at >= start, VanAssignment.created_at <= end).order_by(VanAssignment.created_at)))


def find_van_assignment_by_created_by(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.created_by == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_created_by(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.created_by.ilike(like)).order_by(VanAssignment.id).limit(limit)))


def list_van_assignment_updated_at_between(session: Session, start, end) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.updated_at >= start, VanAssignment.updated_at <= end).order_by(VanAssignment.updated_at)))


def find_van_assignment_by_updated_by(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.updated_by == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_updated_by(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.updated_by.ilike(like)).order_by(VanAssignment.id).limit(limit)))


def find_van_assignment_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.notes_internal == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.notes_internal.ilike(like)).order_by(VanAssignment.id).limit(limit)))


def find_van_assignment_by_external_ref(session: Session, value: str, limit: int = 100) -> list[VanAssignment]:
    return list(session.scalars(select(VanAssignment).where(VanAssignment.external_ref == value).order_by(VanAssignment.id).limit(limit)))


def search_van_assignment_by_external_ref(session: Session, text: str, limit: int = 100) -> list[VanAssignment]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(VanAssignment).where(VanAssignment.external_ref.ilike(like)).order_by(VanAssignment.id).limit(limit)))


# ---- scrap_notes

SCRAP_NOTE_FIELDS = {
    "part_id": "int",
    "warehouse": "str",
    "quantity": "int",
    "reason": "str",
    "approved_by": "str",
    "scrapped_at": "dt",
    "value": "num",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_scrap_note(session: Session, item_id: int) -> ScrapNote:
    item = session.get(ScrapNote, item_id)
    if item is None:
        raise NotFound(f"ScrapNote {item_id} not found")
    return item


def list_scrap_note(session: Session, limit: int = 100, offset: int = 0) -> list[ScrapNote]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(ScrapNote).order_by(ScrapNote.id).limit(limit).offset(offset)))


def count_scrap_note(session: Session) -> int:
    return session.scalar(select(func.count(ScrapNote.id))) or 0


def save_scrap_note(session: Session, **fields) -> ScrapNote:
    unknown = set(fields) - set(SCRAP_NOTE_FIELDS)
    if unknown:
        raise BadField(f"ScrapNote has no fields {sorted(unknown)}")
    item = ScrapNote(**{k: _coerce(SCRAP_NOTE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_scrap_note(session: Session, item_id: int, **fields) -> ScrapNote:
    item = get_scrap_note(session, item_id)
    for key, value in fields.items():
        if key not in SCRAP_NOTE_FIELDS:
            raise BadField(f"ScrapNote has no field {key}")
        setattr(item, key, _coerce(SCRAP_NOTE_FIELDS[key], value))
    session.flush()
    return item


def delete_scrap_note(session: Session, item_id: int) -> None:
    session.delete(get_scrap_note(session, item_id))
    session.flush()


def list_scrap_note_for_part(session: Session, parent_id: int) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.part_id == parent_id).order_by(ScrapNote.id)))


def find_scrap_note_by_warehouse(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.warehouse == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_warehouse(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.warehouse.ilike(like)).order_by(ScrapNote.id).limit(limit)))


def find_scrap_note_by_reason(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.reason == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_reason(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.reason.ilike(like)).order_by(ScrapNote.id).limit(limit)))


def find_scrap_note_by_approved_by(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.approved_by == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_approved_by(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.approved_by.ilike(like)).order_by(ScrapNote.id).limit(limit)))


def list_scrap_note_scrapped_at_between(session: Session, start, end) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.scrapped_at >= start, ScrapNote.scrapped_at <= end).order_by(ScrapNote.scrapped_at)))


def list_scrap_note_created_at_between(session: Session, start, end) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.created_at >= start, ScrapNote.created_at <= end).order_by(ScrapNote.created_at)))


def find_scrap_note_by_created_by(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.created_by == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_created_by(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.created_by.ilike(like)).order_by(ScrapNote.id).limit(limit)))


def list_scrap_note_updated_at_between(session: Session, start, end) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.updated_at >= start, ScrapNote.updated_at <= end).order_by(ScrapNote.updated_at)))


def find_scrap_note_by_updated_by(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.updated_by == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_updated_by(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.updated_by.ilike(like)).order_by(ScrapNote.id).limit(limit)))


def find_scrap_note_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.notes_internal == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.notes_internal.ilike(like)).order_by(ScrapNote.id).limit(limit)))


def find_scrap_note_by_external_ref(session: Session, value: str, limit: int = 100) -> list[ScrapNote]:
    return list(session.scalars(select(ScrapNote).where(ScrapNote.external_ref == value).order_by(ScrapNote.id).limit(limit)))


def search_scrap_note_by_external_ref(session: Session, text: str, limit: int = 100) -> list[ScrapNote]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ScrapNote).where(ScrapNote.external_ref.ilike(like)).order_by(ScrapNote.id).limit(limit)))


# ---- price_agreements

PRICE_AGREEMENT_FIELDS = {
    "supplier_id": "int",
    "part_id": "int",
    "agreed_price": "num",
    "valid_from": "date",
    "valid_to": "date",
    "reference": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_price_agreement(session: Session, item_id: int) -> PriceAgreement:
    item = session.get(PriceAgreement, item_id)
    if item is None:
        raise NotFound(f"PriceAgreement {item_id} not found")
    return item


def list_price_agreement(session: Session, limit: int = 100, offset: int = 0) -> list[PriceAgreement]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(PriceAgreement).order_by(PriceAgreement.id).limit(limit).offset(offset)))


def count_price_agreement(session: Session) -> int:
    return session.scalar(select(func.count(PriceAgreement.id))) or 0


def save_price_agreement(session: Session, **fields) -> PriceAgreement:
    unknown = set(fields) - set(PRICE_AGREEMENT_FIELDS)
    if unknown:
        raise BadField(f"PriceAgreement has no fields {sorted(unknown)}")
    item = PriceAgreement(**{k: _coerce(PRICE_AGREEMENT_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_price_agreement(session: Session, item_id: int, **fields) -> PriceAgreement:
    item = get_price_agreement(session, item_id)
    for key, value in fields.items():
        if key not in PRICE_AGREEMENT_FIELDS:
            raise BadField(f"PriceAgreement has no field {key}")
        setattr(item, key, _coerce(PRICE_AGREEMENT_FIELDS[key], value))
    session.flush()
    return item


def delete_price_agreement(session: Session, item_id: int) -> None:
    session.delete(get_price_agreement(session, item_id))
    session.flush()


def list_price_agreement_for_supplier(session: Session, parent_id: int) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.supplier_id == parent_id).order_by(PriceAgreement.id)))


def list_price_agreement_for_part(session: Session, parent_id: int) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.part_id == parent_id).order_by(PriceAgreement.id)))


def list_price_agreement_valid_from_between(session: Session, start, end) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.valid_from >= start, PriceAgreement.valid_from <= end).order_by(PriceAgreement.valid_from)))


def list_price_agreement_valid_to_between(session: Session, start, end) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.valid_to >= start, PriceAgreement.valid_to <= end).order_by(PriceAgreement.valid_to)))


def find_price_agreement_by_reference(session: Session, value: str, limit: int = 100) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.reference == value).order_by(PriceAgreement.id).limit(limit)))


def search_price_agreement_by_reference(session: Session, text: str, limit: int = 100) -> list[PriceAgreement]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.reference.ilike(like)).order_by(PriceAgreement.id).limit(limit)))


def list_price_agreement_created_at_between(session: Session, start, end) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.created_at >= start, PriceAgreement.created_at <= end).order_by(PriceAgreement.created_at)))


def find_price_agreement_by_created_by(session: Session, value: str, limit: int = 100) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.created_by == value).order_by(PriceAgreement.id).limit(limit)))


def search_price_agreement_by_created_by(session: Session, text: str, limit: int = 100) -> list[PriceAgreement]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.created_by.ilike(like)).order_by(PriceAgreement.id).limit(limit)))


def list_price_agreement_updated_at_between(session: Session, start, end) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.updated_at >= start, PriceAgreement.updated_at <= end).order_by(PriceAgreement.updated_at)))


def find_price_agreement_by_updated_by(session: Session, value: str, limit: int = 100) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.updated_by == value).order_by(PriceAgreement.id).limit(limit)))


def search_price_agreement_by_updated_by(session: Session, text: str, limit: int = 100) -> list[PriceAgreement]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.updated_by.ilike(like)).order_by(PriceAgreement.id).limit(limit)))


def find_price_agreement_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.notes_internal == value).order_by(PriceAgreement.id).limit(limit)))


def search_price_agreement_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[PriceAgreement]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.notes_internal.ilike(like)).order_by(PriceAgreement.id).limit(limit)))


def find_price_agreement_by_external_ref(session: Session, value: str, limit: int = 100) -> list[PriceAgreement]:
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.external_ref == value).order_by(PriceAgreement.id).limit(limit)))


def search_price_agreement_by_external_ref(session: Session, text: str, limit: int = 100) -> list[PriceAgreement]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(PriceAgreement).where(PriceAgreement.external_ref.ilike(like)).order_by(PriceAgreement.id).limit(limit)))


# ---- customer_part_prices

CUSTOMER_PART_PRICE_FIELDS = {
    "customer_code": "str",
    "part_id": "int",
    "sell_price": "num",
    "valid_from": "date",
    "valid_to": "date",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_customer_part_price(session: Session, item_id: int) -> CustomerPartPrice:
    item = session.get(CustomerPartPrice, item_id)
    if item is None:
        raise NotFound(f"CustomerPartPrice {item_id} not found")
    return item


def list_customer_part_price(session: Session, limit: int = 100, offset: int = 0) -> list[CustomerPartPrice]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(CustomerPartPrice).order_by(CustomerPartPrice.id).limit(limit).offset(offset)))


def count_customer_part_price(session: Session) -> int:
    return session.scalar(select(func.count(CustomerPartPrice.id))) or 0


def save_customer_part_price(session: Session, **fields) -> CustomerPartPrice:
    unknown = set(fields) - set(CUSTOMER_PART_PRICE_FIELDS)
    if unknown:
        raise BadField(f"CustomerPartPrice has no fields {sorted(unknown)}")
    item = CustomerPartPrice(**{k: _coerce(CUSTOMER_PART_PRICE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_customer_part_price(session: Session, item_id: int, **fields) -> CustomerPartPrice:
    item = get_customer_part_price(session, item_id)
    for key, value in fields.items():
        if key not in CUSTOMER_PART_PRICE_FIELDS:
            raise BadField(f"CustomerPartPrice has no field {key}")
        setattr(item, key, _coerce(CUSTOMER_PART_PRICE_FIELDS[key], value))
    session.flush()
    return item


def delete_customer_part_price(session: Session, item_id: int) -> None:
    session.delete(get_customer_part_price(session, item_id))
    session.flush()


def find_customer_part_price_by_customer_code(session: Session, value: str, limit: int = 100) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.customer_code == value).order_by(CustomerPartPrice.id).limit(limit)))


def search_customer_part_price_by_customer_code(session: Session, text: str, limit: int = 100) -> list[CustomerPartPrice]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.customer_code.ilike(like)).order_by(CustomerPartPrice.id).limit(limit)))


def list_customer_part_price_for_part(session: Session, parent_id: int) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.part_id == parent_id).order_by(CustomerPartPrice.id)))


def list_customer_part_price_valid_from_between(session: Session, start, end) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.valid_from >= start, CustomerPartPrice.valid_from <= end).order_by(CustomerPartPrice.valid_from)))


def list_customer_part_price_valid_to_between(session: Session, start, end) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.valid_to >= start, CustomerPartPrice.valid_to <= end).order_by(CustomerPartPrice.valid_to)))


def list_customer_part_price_created_at_between(session: Session, start, end) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.created_at >= start, CustomerPartPrice.created_at <= end).order_by(CustomerPartPrice.created_at)))


def find_customer_part_price_by_created_by(session: Session, value: str, limit: int = 100) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.created_by == value).order_by(CustomerPartPrice.id).limit(limit)))


def search_customer_part_price_by_created_by(session: Session, text: str, limit: int = 100) -> list[CustomerPartPrice]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.created_by.ilike(like)).order_by(CustomerPartPrice.id).limit(limit)))


def list_customer_part_price_updated_at_between(session: Session, start, end) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.updated_at >= start, CustomerPartPrice.updated_at <= end).order_by(CustomerPartPrice.updated_at)))


def find_customer_part_price_by_updated_by(session: Session, value: str, limit: int = 100) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.updated_by == value).order_by(CustomerPartPrice.id).limit(limit)))


def search_customer_part_price_by_updated_by(session: Session, text: str, limit: int = 100) -> list[CustomerPartPrice]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.updated_by.ilike(like)).order_by(CustomerPartPrice.id).limit(limit)))


def find_customer_part_price_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.notes_internal == value).order_by(CustomerPartPrice.id).limit(limit)))


def search_customer_part_price_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[CustomerPartPrice]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.notes_internal.ilike(like)).order_by(CustomerPartPrice.id).limit(limit)))


def find_customer_part_price_by_external_ref(session: Session, value: str, limit: int = 100) -> list[CustomerPartPrice]:
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.external_ref == value).order_by(CustomerPartPrice.id).limit(limit)))


def search_customer_part_price_by_external_ref(session: Session, text: str, limit: int = 100) -> list[CustomerPartPrice]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CustomerPartPrice).where(CustomerPartPrice.external_ref.ilike(like)).order_by(CustomerPartPrice.id).limit(limit)))


# ---- hazards

HAZARD_FIELDS = {
    "part_id": "int",
    "un_number": "str",
    "hazard_class": "str",
    "sds_document": "str",
    "storage_notes": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_hazard(session: Session, item_id: int) -> Hazard:
    item = session.get(Hazard, item_id)
    if item is None:
        raise NotFound(f"Hazard {item_id} not found")
    return item


def list_hazard(session: Session, limit: int = 100, offset: int = 0) -> list[Hazard]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(Hazard).order_by(Hazard.id).limit(limit).offset(offset)))


def count_hazard(session: Session) -> int:
    return session.scalar(select(func.count(Hazard.id))) or 0


def save_hazard(session: Session, **fields) -> Hazard:
    unknown = set(fields) - set(HAZARD_FIELDS)
    if unknown:
        raise BadField(f"Hazard has no fields {sorted(unknown)}")
    item = Hazard(**{k: _coerce(HAZARD_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_hazard(session: Session, item_id: int, **fields) -> Hazard:
    item = get_hazard(session, item_id)
    for key, value in fields.items():
        if key not in HAZARD_FIELDS:
            raise BadField(f"Hazard has no field {key}")
        setattr(item, key, _coerce(HAZARD_FIELDS[key], value))
    session.flush()
    return item


def delete_hazard(session: Session, item_id: int) -> None:
    session.delete(get_hazard(session, item_id))
    session.flush()


def list_hazard_for_part(session: Session, parent_id: int) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.part_id == parent_id).order_by(Hazard.id)))


def find_hazard_by_un_number(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.un_number == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_un_number(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.un_number.ilike(like)).order_by(Hazard.id).limit(limit)))


def find_hazard_by_hazard_class(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.hazard_class == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_hazard_class(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.hazard_class.ilike(like)).order_by(Hazard.id).limit(limit)))


def find_hazard_by_sds_document(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.sds_document == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_sds_document(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.sds_document.ilike(like)).order_by(Hazard.id).limit(limit)))


def find_hazard_by_storage_notes(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.storage_notes == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_storage_notes(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.storage_notes.ilike(like)).order_by(Hazard.id).limit(limit)))


def list_hazard_created_at_between(session: Session, start, end) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.created_at >= start, Hazard.created_at <= end).order_by(Hazard.created_at)))


def find_hazard_by_created_by(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.created_by == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_created_by(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.created_by.ilike(like)).order_by(Hazard.id).limit(limit)))


def list_hazard_updated_at_between(session: Session, start, end) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.updated_at >= start, Hazard.updated_at <= end).order_by(Hazard.updated_at)))


def find_hazard_by_updated_by(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.updated_by == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_updated_by(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.updated_by.ilike(like)).order_by(Hazard.id).limit(limit)))


def find_hazard_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.notes_internal == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.notes_internal.ilike(like)).order_by(Hazard.id).limit(limit)))


def find_hazard_by_external_ref(session: Session, value: str, limit: int = 100) -> list[Hazard]:
    return list(session.scalars(select(Hazard).where(Hazard.external_ref == value).order_by(Hazard.id).limit(limit)))


def search_hazard_by_external_ref(session: Session, text: str, limit: int = 100) -> list[Hazard]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(Hazard).where(Hazard.external_ref.ilike(like)).order_by(Hazard.id).limit(limit)))


# ---- count_schedules

COUNT_SCHEDULE_FIELDS = {
    "warehouse": "str",
    "category": "str",
    "frequency_days": "int",
    "next_due": "date",
    "owner_email": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_count_schedule(session: Session, item_id: int) -> CountSchedule:
    item = session.get(CountSchedule, item_id)
    if item is None:
        raise NotFound(f"CountSchedule {item_id} not found")
    return item


def list_count_schedule(session: Session, limit: int = 100, offset: int = 0) -> list[CountSchedule]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(CountSchedule).order_by(CountSchedule.id).limit(limit).offset(offset)))


def count_count_schedule(session: Session) -> int:
    return session.scalar(select(func.count(CountSchedule.id))) or 0


def save_count_schedule(session: Session, **fields) -> CountSchedule:
    unknown = set(fields) - set(COUNT_SCHEDULE_FIELDS)
    if unknown:
        raise BadField(f"CountSchedule has no fields {sorted(unknown)}")
    item = CountSchedule(**{k: _coerce(COUNT_SCHEDULE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_count_schedule(session: Session, item_id: int, **fields) -> CountSchedule:
    item = get_count_schedule(session, item_id)
    for key, value in fields.items():
        if key not in COUNT_SCHEDULE_FIELDS:
            raise BadField(f"CountSchedule has no field {key}")
        setattr(item, key, _coerce(COUNT_SCHEDULE_FIELDS[key], value))
    session.flush()
    return item


def delete_count_schedule(session: Session, item_id: int) -> None:
    session.delete(get_count_schedule(session, item_id))
    session.flush()


def find_count_schedule_by_warehouse(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.warehouse == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_warehouse(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.warehouse.ilike(like)).order_by(CountSchedule.id).limit(limit)))


def find_count_schedule_by_category(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.category == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_category(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.category.ilike(like)).order_by(CountSchedule.id).limit(limit)))


def list_count_schedule_next_due_between(session: Session, start, end) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.next_due >= start, CountSchedule.next_due <= end).order_by(CountSchedule.next_due)))


def find_count_schedule_by_owner_email(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.owner_email == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_owner_email(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.owner_email.ilike(like)).order_by(CountSchedule.id).limit(limit)))


def list_count_schedule_created_at_between(session: Session, start, end) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.created_at >= start, CountSchedule.created_at <= end).order_by(CountSchedule.created_at)))


def find_count_schedule_by_created_by(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.created_by == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_created_by(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.created_by.ilike(like)).order_by(CountSchedule.id).limit(limit)))


def list_count_schedule_updated_at_between(session: Session, start, end) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.updated_at >= start, CountSchedule.updated_at <= end).order_by(CountSchedule.updated_at)))


def find_count_schedule_by_updated_by(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.updated_by == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_updated_by(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.updated_by.ilike(like)).order_by(CountSchedule.id).limit(limit)))


def find_count_schedule_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.notes_internal == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.notes_internal.ilike(like)).order_by(CountSchedule.id).limit(limit)))


def find_count_schedule_by_external_ref(session: Session, value: str, limit: int = 100) -> list[CountSchedule]:
    return list(session.scalars(select(CountSchedule).where(CountSchedule.external_ref == value).order_by(CountSchedule.id).limit(limit)))


def search_count_schedule_by_external_ref(session: Session, text: str, limit: int = 100) -> list[CountSchedule]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(CountSchedule).where(CountSchedule.external_ref.ilike(like)).order_by(CountSchedule.id).limit(limit)))


# ---- import_runs

IMPORT_RUN_FIELDS = {
    "supplier_code": "str",
    "file_name": "str",
    "started_at": "dt",
    "finished_at": "dt",
    "rows_read": "int",
    "rows_failed": "int",
    "status": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_import_run(session: Session, item_id: int) -> ImportRun:
    item = session.get(ImportRun, item_id)
    if item is None:
        raise NotFound(f"ImportRun {item_id} not found")
    return item


def list_import_run(session: Session, limit: int = 100, offset: int = 0) -> list[ImportRun]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(ImportRun).order_by(ImportRun.id).limit(limit).offset(offset)))


def count_import_run(session: Session) -> int:
    return session.scalar(select(func.count(ImportRun.id))) or 0


def save_import_run(session: Session, **fields) -> ImportRun:
    unknown = set(fields) - set(IMPORT_RUN_FIELDS)
    if unknown:
        raise BadField(f"ImportRun has no fields {sorted(unknown)}")
    item = ImportRun(**{k: _coerce(IMPORT_RUN_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_import_run(session: Session, item_id: int, **fields) -> ImportRun:
    item = get_import_run(session, item_id)
    for key, value in fields.items():
        if key not in IMPORT_RUN_FIELDS:
            raise BadField(f"ImportRun has no field {key}")
        setattr(item, key, _coerce(IMPORT_RUN_FIELDS[key], value))
    session.flush()
    return item


def delete_import_run(session: Session, item_id: int) -> None:
    session.delete(get_import_run(session, item_id))
    session.flush()


def find_import_run_by_supplier_code(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.supplier_code == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_supplier_code(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.supplier_code.ilike(like)).order_by(ImportRun.id).limit(limit)))


def find_import_run_by_file_name(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.file_name == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_file_name(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.file_name.ilike(like)).order_by(ImportRun.id).limit(limit)))


def list_import_run_started_at_between(session: Session, start, end) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.started_at >= start, ImportRun.started_at <= end).order_by(ImportRun.started_at)))


def list_import_run_finished_at_between(session: Session, start, end) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.finished_at >= start, ImportRun.finished_at <= end).order_by(ImportRun.finished_at)))


def find_import_run_by_status(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.status == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_status(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.status.ilike(like)).order_by(ImportRun.id).limit(limit)))


def list_import_run_created_at_between(session: Session, start, end) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.created_at >= start, ImportRun.created_at <= end).order_by(ImportRun.created_at)))


def find_import_run_by_created_by(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.created_by == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_created_by(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.created_by.ilike(like)).order_by(ImportRun.id).limit(limit)))


def list_import_run_updated_at_between(session: Session, start, end) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.updated_at >= start, ImportRun.updated_at <= end).order_by(ImportRun.updated_at)))


def find_import_run_by_updated_by(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.updated_by == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_updated_by(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.updated_by.ilike(like)).order_by(ImportRun.id).limit(limit)))


def find_import_run_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.notes_internal == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.notes_internal.ilike(like)).order_by(ImportRun.id).limit(limit)))


def find_import_run_by_external_ref(session: Session, value: str, limit: int = 100) -> list[ImportRun]:
    return list(session.scalars(select(ImportRun).where(ImportRun.external_ref == value).order_by(ImportRun.id).limit(limit)))


def search_import_run_by_external_ref(session: Session, text: str, limit: int = 100) -> list[ImportRun]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportRun).where(ImportRun.external_ref.ilike(like)).order_by(ImportRun.id).limit(limit)))


# ---- import_failures

IMPORT_FAILURE_FIELDS = {
    "run_id": "int",
    "row_number": "int",
    "message": "str",
    "raw": "str",
    "created_at": "dt",
    "created_by": "str",
    "updated_at": "dt",
    "updated_by": "str",
    "notes_internal": "str",
    "external_ref": "str",
}


def get_import_failure(session: Session, item_id: int) -> ImportFailure:
    item = session.get(ImportFailure, item_id)
    if item is None:
        raise NotFound(f"ImportFailure {item_id} not found")
    return item


def list_import_failure(session: Session, limit: int = 100, offset: int = 0) -> list[ImportFailure]:
    limit, offset = _page(limit, offset)
    return list(session.scalars(select(ImportFailure).order_by(ImportFailure.id).limit(limit).offset(offset)))


def count_import_failure(session: Session) -> int:
    return session.scalar(select(func.count(ImportFailure.id))) or 0


def save_import_failure(session: Session, **fields) -> ImportFailure:
    unknown = set(fields) - set(IMPORT_FAILURE_FIELDS)
    if unknown:
        raise BadField(f"ImportFailure has no fields {sorted(unknown)}")
    item = ImportFailure(**{k: _coerce(IMPORT_FAILURE_FIELDS[k], v) for k, v in fields.items()})
    session.add(item)
    session.flush()
    return item


def update_import_failure(session: Session, item_id: int, **fields) -> ImportFailure:
    item = get_import_failure(session, item_id)
    for key, value in fields.items():
        if key not in IMPORT_FAILURE_FIELDS:
            raise BadField(f"ImportFailure has no field {key}")
        setattr(item, key, _coerce(IMPORT_FAILURE_FIELDS[key], value))
    session.flush()
    return item


def delete_import_failure(session: Session, item_id: int) -> None:
    session.delete(get_import_failure(session, item_id))
    session.flush()


def list_import_failure_for_run(session: Session, parent_id: int) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.run_id == parent_id).order_by(ImportFailure.id)))


def find_import_failure_by_message(session: Session, value: str, limit: int = 100) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.message == value).order_by(ImportFailure.id).limit(limit)))


def search_import_failure_by_message(session: Session, text: str, limit: int = 100) -> list[ImportFailure]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportFailure).where(ImportFailure.message.ilike(like)).order_by(ImportFailure.id).limit(limit)))


def find_import_failure_by_raw(session: Session, value: str, limit: int = 100) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.raw == value).order_by(ImportFailure.id).limit(limit)))


def search_import_failure_by_raw(session: Session, text: str, limit: int = 100) -> list[ImportFailure]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportFailure).where(ImportFailure.raw.ilike(like)).order_by(ImportFailure.id).limit(limit)))


def list_import_failure_created_at_between(session: Session, start, end) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.created_at >= start, ImportFailure.created_at <= end).order_by(ImportFailure.created_at)))


def find_import_failure_by_created_by(session: Session, value: str, limit: int = 100) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.created_by == value).order_by(ImportFailure.id).limit(limit)))


def search_import_failure_by_created_by(session: Session, text: str, limit: int = 100) -> list[ImportFailure]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportFailure).where(ImportFailure.created_by.ilike(like)).order_by(ImportFailure.id).limit(limit)))


def list_import_failure_updated_at_between(session: Session, start, end) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.updated_at >= start, ImportFailure.updated_at <= end).order_by(ImportFailure.updated_at)))


def find_import_failure_by_updated_by(session: Session, value: str, limit: int = 100) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.updated_by == value).order_by(ImportFailure.id).limit(limit)))


def search_import_failure_by_updated_by(session: Session, text: str, limit: int = 100) -> list[ImportFailure]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportFailure).where(ImportFailure.updated_by.ilike(like)).order_by(ImportFailure.id).limit(limit)))


def find_import_failure_by_notes_internal(session: Session, value: str, limit: int = 100) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.notes_internal == value).order_by(ImportFailure.id).limit(limit)))


def search_import_failure_by_notes_internal(session: Session, text: str, limit: int = 100) -> list[ImportFailure]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportFailure).where(ImportFailure.notes_internal.ilike(like)).order_by(ImportFailure.id).limit(limit)))


def find_import_failure_by_external_ref(session: Session, value: str, limit: int = 100) -> list[ImportFailure]:
    return list(session.scalars(select(ImportFailure).where(ImportFailure.external_ref == value).order_by(ImportFailure.id).limit(limit)))


def search_import_failure_by_external_ref(session: Session, text: str, limit: int = 100) -> list[ImportFailure]:
    like = f"%{text.strip()}%"
    return list(session.scalars(select(ImportFailure).where(ImportFailure.external_ref.ilike(like)).order_by(ImportFailure.id).limit(limit)))

