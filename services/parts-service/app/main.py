"""FastAPI entry point: uvicorn app.main:app --port 8090"""
from fastapi import FastAPI

from app.db import init_db
from app.routers import admin_warehouse, admin_bin, admin_supplier_contact, admin_category_rule, admin_reorder_rule, admin_kit, admin_stock_count, admin_return_note, admin_transfer_note, admin_delivery_note, parts, reports, reservations, stock_admin, suppliers, token

app = FastAPI(title="WorkOrderHub parts service", version="2.3.0")
app.include_router(token.router)
app.include_router(parts.router)
app.include_router(reservations.router)
app.include_router(stock_admin.router)
app.include_router(suppliers.router)
app.include_router(reports.router)
app.include_router(admin_warehouse.router)
app.include_router(admin_bin.router)
app.include_router(admin_supplier_contact.router)
app.include_router(admin_category_rule.router)
app.include_router(admin_reorder_rule.router)
app.include_router(admin_kit.router)
app.include_router(admin_stock_count.router)
app.include_router(admin_return_note.router)
app.include_router(admin_transfer_note.router)
app.include_router(admin_delivery_note.router)


@app.on_event("startup")
def _startup():
    init_db()


@app.get("/health")
def health():
    return {"status": "ok"}
