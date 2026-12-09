-- V003: business keys must be unique
ALTER TABLE work_orders ADD CONSTRAINT uq_wo_number UNIQUE (order_number);
ALTER TABLE invoices ADD CONSTRAINT uq_invoice_number UNIQUE (invoice_number);
ALTER TABLE cost_centers ADD CONSTRAINT uq_cost_center_code UNIQUE (code);
