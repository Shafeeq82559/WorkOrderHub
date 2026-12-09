"""Admin endpoints for category rules."""
from fastapi import APIRouter, Body, Depends, HTTPException
from sqlalchemy.orm import Session

from app.auth import require_token
from app.db import get_session
from app.services import store

router = APIRouter(prefix="/admin/category-rules", tags=["admin"], dependencies=[Depends(require_token)])


@router.get("")
def list_items(limit: int = 100, offset: int = 0, session: Session = Depends(get_session)):
    return {"total": store.count_category_rule(session),
            "items": [i.to_dict() for i in store.list_category_rule(session, limit, offset)]}


@router.get("/{item_id}")
def get_item(item_id: int, session: Session = Depends(get_session)):
    try:
        return store.get_category_rule(session, item_id).to_dict()
    except store.NotFound as exc:
        raise HTTPException(404, str(exc))


@router.post("", status_code=201)
def create_item(body: dict = Body(...), session: Session = Depends(get_session)):
    try:
        return store.save_category_rule(session, **body).to_dict()
    except (store.BadField, ValueError) as exc:
        raise HTTPException(422, str(exc))


@router.put("/{item_id}")
def update_item(item_id: int, body: dict = Body(...), session: Session = Depends(get_session)):
    try:
        return store.update_category_rule(session, item_id, **body).to_dict()
    except store.NotFound as exc:
        raise HTTPException(404, str(exc))
    except (store.BadField, ValueError) as exc:
        raise HTTPException(422, str(exc))


@router.delete("/{item_id}", status_code=204)
def delete_item(item_id: int, session: Session = Depends(get_session)):
    try:
        store.delete_category_rule(session, item_id)
    except store.NotFound as exc:
        raise HTTPException(404, str(exc))
