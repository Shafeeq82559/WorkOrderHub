"""Printable documents for the stores team: delivery notes, return notes, transfer notes and pick lists."""
from datetime import datetime

from sqlalchemy.orm import Session

from app.models import Part
from app.services import store
from app.services.warehouses import display_name

WIDTH = 78


def _rule(char='-'):
    return char * WIDTH


def _row(*cells, widths=(18, 40, 10, 10)):
    return ''.join(str(c)[:w].ljust(w) for c, w in zip(cells, widths)).rstrip()


def _part(session: Session, part_id):
    part = session.get(Part, part_id) if part_id else None
    return (part.sku, part.description) if part else ('?', 'unknown part')


def render_delivery_note(session: Session, note_id: int) -> str:
    note = store.get_delivery_note(session, note_id)
    lines = store.list_delivery_line_for_delivery(session, note_id)
    out = [_rule('='), 'DELIVERY NOTE'.center(WIDTH), _rule('=')]
    out.append(f"Reference       {getattr(note, 'reference', '') or ''}")
    out.append(f"Received by     {getattr(note, 'received_by', '') or ''}")
    out.append(f"Received at     {getattr(note, 'received_at', '') or ''}")
    out.append(f"Warehouse       {getattr(note, 'warehouse', '') or ''}")
    out.append(_rule())
    out.append(_row('SKU', 'Description', 'quantity', 'damaged'))
    out.append(_rule())
    total = 0
    for line in lines:
        sku, description = _part(session, line.part_id)
        out.append(_row(sku, description, line.quantity, line.damaged or ''))
        total += line.quantity or 0
    out.append(_rule())
    out.append(f"Lines: {len(lines)}   Units: {total}")
    out.append(f"Printed {datetime.utcnow():%d/%m/%Y %H:%M} UTC")
    return '\n'.join(out) + '\n'


def delivery_note_csv(session: Session, note_id: int) -> str:
    lines = store.list_delivery_line_for_delivery(session, note_id)
    rows = ['sku,description,quantity,damaged']
    for line in lines:
        sku, description = _part(session, line.part_id)
        safe = description.replace('"', '""')
        rows.append(f'{sku},"{safe}",{line.quantity},{line.damaged or ""}')
    return '\r\n'.join(rows) + '\r\n'


def render_return_note(session: Session, note_id: int) -> str:
    note = store.get_return_note(session, note_id)
    lines = store.list_return_line_for_return(session, note_id)
    out = [_rule('='), 'RETURN NOTE'.center(WIDTH), _rule('=')]
    out.append(f"Reference       {getattr(note, 'reference', '') or ''}")
    out.append(f"Raised by       {getattr(note, 'raised_by', '') or ''}")
    out.append(f"Raised at       {getattr(note, 'raised_at', '') or ''}")
    out.append(f"Status          {getattr(note, 'status', '') or ''}")
    out.append(_rule())
    out.append(_row('SKU', 'Description', 'quantity', 'condition'))
    out.append(_rule())
    total = 0
    for line in lines:
        sku, description = _part(session, line.part_id)
        out.append(_row(sku, description, line.quantity, line.condition or ''))
        total += line.quantity or 0
    out.append(_rule())
    out.append(f"Lines: {len(lines)}   Units: {total}")
    out.append(f"Printed {datetime.utcnow():%d/%m/%Y %H:%M} UTC")
    return '\n'.join(out) + '\n'


def return_note_csv(session: Session, note_id: int) -> str:
    lines = store.list_return_line_for_return(session, note_id)
    rows = ['sku,description,quantity,condition']
    for line in lines:
        sku, description = _part(session, line.part_id)
        safe = description.replace('"', '""')
        rows.append(f'{sku},"{safe}",{line.quantity},{line.condition or ""}')
    return '\r\n'.join(rows) + '\r\n'


def render_transfer_note(session: Session, note_id: int) -> str:
    note = store.get_transfer_note(session, note_id)
    lines = store.list_transfer_line_for_transfer(session, note_id)
    out = [_rule('='), 'TRANSFER NOTE'.center(WIDTH), _rule('=')]
    out.append(f"Reference       {getattr(note, 'reference', '') or ''}")
    out.append(f"Source          {getattr(note, 'source', '') or ''}")
    out.append(f"Target          {getattr(note, 'target', '') or ''}")
    out.append(f"Raised by       {getattr(note, 'raised_by', '') or ''}")
    out.append(f"Raised at       {getattr(note, 'raised_at', '') or ''}")
    out.append(f"Status          {getattr(note, 'status', '') or ''}")
    out.append(_rule())
    out.append(_row('SKU', 'Description', 'quantity', 'received '))
    out.append(_rule())
    total = 0
    for line in lines:
        sku, description = _part(session, line.part_id)
        out.append(_row(sku, description, line.quantity, line.received_quantity or ''))
        total += line.quantity or 0
    out.append(_rule())
    out.append(f"Lines: {len(lines)}   Units: {total}")
    out.append(f"Printed {datetime.utcnow():%d/%m/%Y %H:%M} UTC")
    return '\n'.join(out) + '\n'


def transfer_note_csv(session: Session, note_id: int) -> str:
    lines = store.list_transfer_line_for_transfer(session, note_id)
    rows = ['sku,description,quantity,received_quantity']
    for line in lines:
        sku, description = _part(session, line.part_id)
        safe = description.replace('"', '""')
        rows.append(f'{sku},"{safe}",{line.quantity},{line.received_quantity or ""}')
    return '\r\n'.join(rows) + '\r\n'


def pick_list(session: Session, warehouse: str, items: list[tuple[str, int]]) -> str:
    """Pick list for a van restock: (sku, quantity) pairs sorted by bin location."""
    out = [_rule('='), f'PICK LIST - {display_name(warehouse)}'.center(WIDTH), _rule('=')]
    for sku, qty in sorted(items):
        out.append(_row(sku, '', qty, '[  ]'))
    out.append(_rule())
    return '\n'.join(out) + '\n'
