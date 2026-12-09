"""Readers for each supplier's price list file. Each returns normalised rows for the importer."""
import csv
import io
from dataclasses import dataclass
from decimal import Decimal, InvalidOperation


@dataclass
class PriceRow:
    sku: str
    description: str
    cost_price: Decimal
    unit: str
    line_number: int


class PriceFileError(ValueError):
    pass


UNIT_ALIASES = {
    'EACH': 'EA', 'EA': 'EA', 'PC': 'EA', 'PCS': 'EA', 'PAIR': 'PR', 'PR': 'PR', 'BOX10': 'BX10',
    'BX10': 'BX10', 'BOX OF 10': 'BX10', '10': 'BX10', 'BOX100': 'BX100', 'BX100': 'BX100', '100': 'BX100',
    'M': 'M', 'METRE': 'M', 'MTR': 'M', 'L': 'L', 'LTR': 'L', 'LITRE': 'L', 'KG': 'KG',
}


def normalise_unit(raw: str) -> str:
    key = (raw or '').strip().upper()
    return UNIT_ALIASES.get(key, key or 'EA')


def parse_cost(raw: str, line: int) -> Decimal:
    text = (raw or '').replace('£', '').replace(',', '').strip()
    try:
        value = Decimal(text)
    except InvalidOperation as exc:
        raise PriceFileError(f'line {line}: bad price {raw!r}') from exc
    if value < 0:
        raise PriceFileError(f'line {line}: negative price')
    return value


def read_airco(text: str) -> list[PriceRow]:
    """AIRCO: columns 'Part No', 'Description', 'Net', 'UOM'."""
    reader = csv.DictReader(io.StringIO(text), delimiter=',')
    required = ['Part No', 'Description', 'Net']
    missing = [c for c in required if c not in (reader.fieldnames or [])]
    if missing:
        raise PriceFileError(f'AIRCO file is missing columns {missing}')
    rows: list[PriceRow] = []
    seen: set[str] = set()
    for number, raw in enumerate(reader, start=2):
        sku = (raw.get('Part No') or '').strip().upper()
        if not sku:
            continue
        if sku in seen:
            raise PriceFileError(f'AIRCO line {number}: duplicate SKU {sku}')
        seen.add(sku)
        rows.append(PriceRow(
            sku=sku,
            description=(raw.get('Description') or '').strip(),
            cost_price=parse_cost(raw.get('Net', ''), number),
            unit=normalise_unit(raw.get('UOM', '')),
            line_number=number,
        ))
    return rows


def summarise_airco(rows: list[PriceRow]) -> dict:
    total = sum((r.cost_price for r in rows), Decimal(0))
    return {
        'supplier': 'AIRCO',
        'rows': len(rows),
        'average_cost': (total / len(rows)).quantize(Decimal('0.0001')) if rows else Decimal(0),
        'units': sorted({r.unit for r in rows}),
    }


def read_sparks(text: str) -> list[PriceRow]:
    """SPARKS: columns 'SKU', 'Item Description', 'Trade Price', 'Pack'."""
    reader = csv.DictReader(io.StringIO(text), delimiter=';')
    required = ['SKU', 'Item Description', 'Trade Price']
    missing = [c for c in required if c not in (reader.fieldnames or [])]
    if missing:
        raise PriceFileError(f'SPARKS file is missing columns {missing}')
    rows: list[PriceRow] = []
    seen: set[str] = set()
    for number, raw in enumerate(reader, start=2):
        sku = (raw.get('SKU') or '').strip().upper()
        if not sku:
            continue
        if sku in seen:
            raise PriceFileError(f'SPARKS line {number}: duplicate SKU {sku}')
        seen.add(sku)
        rows.append(PriceRow(
            sku=sku,
            description=(raw.get('Item Description') or '').strip(),
            cost_price=parse_cost(raw.get('Trade Price', ''), number),
            unit=normalise_unit(raw.get('Pack', '')),
            line_number=number,
        ))
    return rows


def summarise_sparks(rows: list[PriceRow]) -> dict:
    total = sum((r.cost_price for r in rows), Decimal(0))
    return {
        'supplier': 'SPARKS',
        'rows': len(rows),
        'average_cost': (total / len(rows)).quantize(Decimal('0.0001')) if rows else Decimal(0),
        'units': sorted({r.unit for r in rows}),
    }


def read_flowline(text: str) -> list[PriceRow]:
    """FLOWLINE: columns 'Item', 'Name', 'Cost', 'Unit'."""
    reader = csv.DictReader(io.StringIO(text), delimiter='|')
    required = ['Item', 'Name', 'Cost']
    missing = [c for c in required if c not in (reader.fieldnames or [])]
    if missing:
        raise PriceFileError(f'FLOWLINE file is missing columns {missing}')
    rows: list[PriceRow] = []
    seen: set[str] = set()
    for number, raw in enumerate(reader, start=2):
        sku = (raw.get('Item') or '').strip().upper()
        if not sku:
            continue
        if sku in seen:
            raise PriceFileError(f'FLOWLINE line {number}: duplicate SKU {sku}')
        seen.add(sku)
        rows.append(PriceRow(
            sku=sku,
            description=(raw.get('Name') or '').strip(),
            cost_price=parse_cost(raw.get('Cost', ''), number),
            unit=normalise_unit(raw.get('Unit', '')),
            line_number=number,
        ))
    return rows


def summarise_flowline(rows: list[PriceRow]) -> dict:
    total = sum((r.cost_price for r in rows), Decimal(0))
    return {
        'supplier': 'FLOWLINE',
        'rows': len(rows),
        'average_cost': (total / len(rows)).quantize(Decimal('0.0001')) if rows else Decimal(0),
        'units': sorted({r.unit for r in rows}),
    }


def read_liftpro(text: str) -> list[PriceRow]:
    """LIFTPRO: columns 'Part Number', 'Part Description', 'Price GBP', 'Qty Per'."""
    reader = csv.DictReader(io.StringIO(text), delimiter=',')
    required = ['Part Number', 'Part Description', 'Price GBP']
    missing = [c for c in required if c not in (reader.fieldnames or [])]
    if missing:
        raise PriceFileError(f'LIFTPRO file is missing columns {missing}')
    rows: list[PriceRow] = []
    seen: set[str] = set()
    for number, raw in enumerate(reader, start=2):
        sku = (raw.get('Part Number') or '').strip().upper()
        if not sku:
            continue
        if sku in seen:
            raise PriceFileError(f'LIFTPRO line {number}: duplicate SKU {sku}')
        seen.add(sku)
        rows.append(PriceRow(
            sku=sku,
            description=(raw.get('Part Description') or '').strip(),
            cost_price=parse_cost(raw.get('Price GBP', ''), number),
            unit=normalise_unit(raw.get('Qty Per', '')),
            line_number=number,
        ))
    return rows


def summarise_liftpro(rows: list[PriceRow]) -> dict:
    total = sum((r.cost_price for r in rows), Decimal(0))
    return {
        'supplier': 'LIFTPRO',
        'rows': len(rows),
        'average_cost': (total / len(rows)).quantize(Decimal('0.0001')) if rows else Decimal(0),
        'units': sorted({r.unit for r in rows}),
    }


def read_firesafe(text: str) -> list[PriceRow]:
    """FIRESAFE: columns 'Code', 'Product', 'Net Price', 'Sell Unit'."""
    reader = csv.DictReader(io.StringIO(text), delimiter=',')
    required = ['Code', 'Product', 'Net Price']
    missing = [c for c in required if c not in (reader.fieldnames or [])]
    if missing:
        raise PriceFileError(f'FIRESAFE file is missing columns {missing}')
    rows: list[PriceRow] = []
    seen: set[str] = set()
    for number, raw in enumerate(reader, start=2):
        sku = (raw.get('Code') or '').strip().upper()
        if not sku:
            continue
        if sku in seen:
            raise PriceFileError(f'FIRESAFE line {number}: duplicate SKU {sku}')
        seen.add(sku)
        rows.append(PriceRow(
            sku=sku,
            description=(raw.get('Product') or '').strip(),
            cost_price=parse_cost(raw.get('Net Price', ''), number),
            unit=normalise_unit(raw.get('Sell Unit', '')),
            line_number=number,
        ))
    return rows


def summarise_firesafe(rows: list[PriceRow]) -> dict:
    total = sum((r.cost_price for r in rows), Decimal(0))
    return {
        'supplier': 'FIRESAFE',
        'rows': len(rows),
        'average_cost': (total / len(rows)).quantize(Decimal('0.0001')) if rows else Decimal(0),
        'units': sorted({r.unit for r in rows}),
    }


def read_fixit(text: str) -> list[PriceRow]:
    """FIXIT: columns 'Ref', 'Desc', 'Unit Cost', 'Pack Size'."""
    reader = csv.DictReader(io.StringIO(text), delimiter='\t')
    required = ['Ref', 'Desc', 'Unit Cost']
    missing = [c for c in required if c not in (reader.fieldnames or [])]
    if missing:
        raise PriceFileError(f'FIXIT file is missing columns {missing}')
    rows: list[PriceRow] = []
    seen: set[str] = set()
    for number, raw in enumerate(reader, start=2):
        sku = (raw.get('Ref') or '').strip().upper()
        if not sku:
            continue
        if sku in seen:
            raise PriceFileError(f'FIXIT line {number}: duplicate SKU {sku}')
        seen.add(sku)
        rows.append(PriceRow(
            sku=sku,
            description=(raw.get('Desc') or '').strip(),
            cost_price=parse_cost(raw.get('Unit Cost', ''), number),
            unit=normalise_unit(raw.get('Pack Size', '')),
            line_number=number,
        ))
    return rows


def summarise_fixit(rows: list[PriceRow]) -> dict:
    total = sum((r.cost_price for r in rows), Decimal(0))
    return {
        'supplier': 'FIXIT',
        'rows': len(rows),
        'average_cost': (total / len(rows)).quantize(Decimal('0.0001')) if rows else Decimal(0),
        'units': sorted({r.unit for r in rows}),
    }


READERS = {
    'AIRCO': read_airco,
    'SPARKS': read_sparks,
    'FLOWLINE': read_flowline,
    'LIFTPRO': read_liftpro,
    'FIRESAFE': read_firesafe,
    'FIXIT': read_fixit,
}


def read_price_list(supplier_code: str, text: str) -> list[PriceRow]:
    try:
        reader = READERS[supplier_code.upper()]
    except KeyError as exc:
        raise PriceFileError(f'No reader for supplier {supplier_code}') from exc
    return reader(text)
