-- Indexes for the work order lists and reports. Run after migrations.
CREATE INDEX ix_wo_requester_created ON work_orders (requester_email, created_at);
CREATE INDEX ix_wo_status ON work_orders (status);
CREATE INDEX ix_wo_created ON work_orders (created_at);
CREATE INDEX ix_approvals_approver ON approvals (approver_email, decision);
CREATE INDEX ix_invoices_issued ON invoices (issued_on);
CREATE INDEX ix_invoices_cost_center ON invoices (cost_center_code);
CREATE INDEX ix_audit_entity ON audit_events (entity_type, entity_id);
CREATE INDEX ix_time_entries_wo ON time_entries (work_order_id, work_date);
