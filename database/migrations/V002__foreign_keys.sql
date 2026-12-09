-- V002: foreign keys
ALTER TABLE sites ADD CONSTRAINT fk_sites_customer FOREIGN KEY (customer_id) REFERENCES customers (id);
ALTER TABLE assets ADD CONSTRAINT fk_assets_site FOREIGN KEY (site_id) REFERENCES sites (id);
ALTER TABLE work_orders ADD CONSTRAINT fk_wo_site FOREIGN KEY (site_id) REFERENCES sites (id);
ALTER TABLE work_orders ADD CONSTRAINT fk_wo_asset FOREIGN KEY (asset_id) REFERENCES assets (id);
ALTER TABLE work_orders ADD CONSTRAINT fk_wo_technician FOREIGN KEY (assigned_technician_id) REFERENCES technicians (id);
ALTER TABLE approvals ADD CONSTRAINT fk_approvals_wo FOREIGN KEY (work_order_id) REFERENCES work_orders (id);
ALTER TABLE invoices ADD CONSTRAINT fk_invoices_wo FOREIGN KEY (work_order_id) REFERENCES work_orders (id);
ALTER TABLE invoice_lines ADD CONSTRAINT fk_lines_invoice FOREIGN KEY (invoice_id) REFERENCES invoices (id);
ALTER TABLE time_entries ADD CONSTRAINT fk_time_wo FOREIGN KEY (work_order_id) REFERENCES work_orders (id);
ALTER TABLE part_usages ADD CONSTRAINT fk_parts_wo FOREIGN KEY (work_order_id) REFERENCES work_orders (id);
