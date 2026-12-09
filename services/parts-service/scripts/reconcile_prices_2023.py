"""One-off: compares 2023 invoiced part prices with what the catalogue would charge today.
Uses the old float rounding so the numbers match the 2023 invoices. Do not reuse for live pricing."""
import csv
import sys
from decimal import Decimal
from pathlib import Path

from app.utils.money import _legacy_round, percent_of


def main(path: str) -> None:
    diffs = 0
    with Path(path).open(newline="", encoding="utf-8") as handle:
        for row in csv.DictReader(handle):
            cost = Decimal(row["cost_price"])
            expected = _legacy_round(cost + percent_of(cost, int(row["markup_percent"])))
            if expected != Decimal(row["invoiced_price"]):
                diffs += 1
                print(f"{row['sku']}: invoiced {row['invoiced_price']} expected {expected}")
    print(f"{diffs} differences")


if __name__ == "__main__":
    main(sys.argv[1])
