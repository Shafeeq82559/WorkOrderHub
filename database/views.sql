-- Reporting views used by the finance Power BI workspace.
CREATE OR REPLACE VIEW v_open_work_orders AS
SELECT w.id, w.order_number, w.status, w.priority, s.name AS site_name, w.created_at, w.due_by
FROM work_orders w JOIN sites s ON s.id = w.site_id
WHERE w.status IN ('SUBMITTED', 'APPROVED', 'IN_PROGRESS');

CREATE OR REPLACE VIEW v_invoice_totals_by_month AS
SELECT DATE_FORMAT(issued_on, '%Y-%m') AS month, cost_center_code, SUM(grand_total) AS total
FROM invoices WHERE status <> 'VOID'
GROUP BY DATE_FORMAT(issued_on, '%Y-%m'), cost_center_code;
