from decimal import Decimal

import pytest

from app.services.price_imports import PriceFileError, read_price_list


def test_airco_file():
    rows = read_price_list("AIRCO", "Part No,Description,Net,UOM\nflt-1,Filter,12.50,each\n")
    assert rows[0].sku == "FLT-1"
    assert rows[0].cost_price == Decimal("12.50")
    assert rows[0].unit == "EA"


def test_missing_column():
    with pytest.raises(PriceFileError):
        read_price_list("SPARKS", "SKU;Item Description\nA;B\n")


def test_duplicate_sku():
    with pytest.raises(PriceFileError):
        read_price_list("FLOWLINE", "Item|Name|Cost|Unit\nA|x|1|EA\nA|y|2|EA\n")
