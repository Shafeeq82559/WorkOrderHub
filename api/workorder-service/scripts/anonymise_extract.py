"""Anonymises a production extract before it is shared with suppliers.
Replaces personal data columns with stable fake values (same input -> same output)."""
import csv
import hashlib
import sys

PERSONAL_COLUMNS = {
    "customers": ['name', 'legal_name', 'billing_email', 'billing_address'],
    "sites": ['name', 'address_line', 'address_line2', 'key_holder', 'key_holder_phone'],
    "work_orders": ['requester_email', 'contact_name', 'contact_phone'],
    "technicians": ['full_name', 'email', 'phone', 'mobile', 'van_registration', 'supervisor_email', 'payroll_ref', 'emergency_contact'],
    "crews": ['name', 'supervisor_email'],
    "approvals": ['approver_email'],
    "approval_steps": ['role_name', 'approver_email'],
    "invoices": ['billing_email'],
    "cost_centers": ['name', 'owner_email', 'finance_contact'],
    "attachments": ['file_name'],
    "audit_events": ['ip_address'],
    "notifications": ['recipient_email'],
    "sla_policies": ['name', 'escalation_email'],
    "holidays": ['name'],
}


def fake(value, column):
    if not value:
        return value
    digest = hashlib.sha256(f'{column}:{value}'.encode()).hexdigest()[:10]
    if 'email' in column:
        return f'user_{digest}@example.test'
    if 'phone' in column or 'mobile' in column:
        return '07700 ' + str(int(digest, 16))[:6]
    return f'{column}_{digest}'


def anonymise(table, reader, writer):
    personal = set(PERSONAL_COLUMNS.get(table, []))
    for row in reader:
        writer.writerow({k: (fake(v, k) if k in personal else v) for k, v in row.items()})


def main(table, src, dst):
    with open(src, newline='', encoding='utf-8') as fin, open(dst, 'w', newline='', encoding='utf-8') as fout:
        reader = csv.DictReader(fin)
        writer = csv.DictWriter(fout, fieldnames=reader.fieldnames)
        writer.writeheader()
        anonymise(table, reader, writer)


if __name__ == '__main__':
    main(*sys.argv[1:4])
