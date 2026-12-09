"""Scheduled jobs. Run with: python -m app.jobs <job-name>"""
import logging
import sys
from datetime import date, datetime

from app.db import init_db, session_scope
from app.services import alerts, reservations, store

LOG = logging.getLogger("parts.jobs")


def expire_reservations() -> int:
    with session_scope() as session:
        count = reservations.expire_old(session, date.today())
    LOG.info("Released %s expired reservations", count)
    return count


def low_stock_check() -> int:
    with session_scope() as session:
        raised = alerts.check_low_stock(session)
    LOG.info("Raised %s low-stock alerts", len(raised))
    return len(raised)


def due_counts() -> list[dict]:
    with session_scope() as session:
        due = [s.to_dict() for s in store.list_count_schedule(session, limit=500)
               if s.next_due is not None and s.next_due <= date.today()]
    LOG.info("%s stock counts due", len(due))
    return due


def backorder_report() -> list[dict]:
    with session_scope() as session:
        late = [b.to_dict() for b in store.find_backorder_by_status(session, "OPEN", limit=500)
                if b.expected_on is not None and b.expected_on < date.today()]
    LOG.info("%s backorders are late", len(late))
    return late


def stale_imports(hours: int = 6) -> list[dict]:
    now = datetime.utcnow()
    with session_scope() as session:
        stuck = [r.to_dict() for r in store.find_import_run_by_status(session, "RUNNING", limit=500)
                 if r.started_at is not None and (now - r.started_at).total_seconds() > hours * 3600]
    return stuck


JOBS = {
    "expire-reservations": expire_reservations,
    "low-stock-check": low_stock_check,
    "due-counts": due_counts,
    "backorder-report": backorder_report,
    "stale-imports": stale_imports,
}


def main(argv: list[str]) -> int:
    logging.basicConfig(level=logging.INFO)
    if len(argv) != 1 or argv[0] not in JOBS:
        print("usage: python -m app.jobs " + "|".join(JOBS))
        return 2
    init_db()
    JOBS[argv[0]]()
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
