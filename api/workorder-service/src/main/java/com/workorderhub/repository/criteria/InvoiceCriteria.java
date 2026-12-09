package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching invoices. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class InvoiceCriteria {

    private Long workOrderIdMin;
    private Long workOrderIdMax;
    private String invoiceNumber;
    private String status;
    private BigDecimal labourTotalMin;
    private BigDecimal labourTotalMax;
    private BigDecimal partsTotalMin;
    private BigDecimal partsTotalMax;
    private BigDecimal taxTotalMin;
    private BigDecimal taxTotalMax;
    private BigDecimal grandTotalMin;
    private BigDecimal grandTotalMax;
    private String currency;
    private LocalDate issuedOnFrom;
    private LocalDate issuedOnTo;
    private String costCenterCode;
    private LocalDate dueOnFrom;
    private LocalDate dueOnTo;
    private LocalDate paidOnFrom;
    private LocalDate paidOnTo;
    private BigDecimal paidAmountMin;
    private BigDecimal paidAmountMax;
    private String paymentMethod;
    private String paymentReference;
    private Long customerIdMin;
    private Long customerIdMax;
    private String billingEmail;
    private String purchaseOrderNumber;
    private String creditNoteRef;
    private LocalDateTime exportedAtFrom;
    private LocalDateTime exportedAtTo;
    private String ledgerCode;
    private String createdBy;
    private String updatedBy;
    private LocalDateTime lastModifiedAtFrom;
    private LocalDateTime lastModifiedAtTo;
    private Long versionNoMin;
    private Long versionNoMax;
    private String sourceSystem;
    private String externalRef;
    private String tenantCode;
    private String orderBy = "id";
    private boolean descending;
    private int limit = 200;

    public InvoiceCriteria workOrderIdMin(Long value) {
        this.workOrderIdMin = value;
        return this;
    }
    public InvoiceCriteria workOrderIdMax(Long value) {
        this.workOrderIdMax = value;
        return this;
    }
    public InvoiceCriteria invoiceNumber(String value) {
        this.invoiceNumber = value;
        return this;
    }
    public InvoiceCriteria status(String value) {
        this.status = value;
        return this;
    }
    public InvoiceCriteria labourTotalMin(BigDecimal value) {
        this.labourTotalMin = value;
        return this;
    }
    public InvoiceCriteria labourTotalMax(BigDecimal value) {
        this.labourTotalMax = value;
        return this;
    }
    public InvoiceCriteria partsTotalMin(BigDecimal value) {
        this.partsTotalMin = value;
        return this;
    }
    public InvoiceCriteria partsTotalMax(BigDecimal value) {
        this.partsTotalMax = value;
        return this;
    }
    public InvoiceCriteria taxTotalMin(BigDecimal value) {
        this.taxTotalMin = value;
        return this;
    }
    public InvoiceCriteria taxTotalMax(BigDecimal value) {
        this.taxTotalMax = value;
        return this;
    }
    public InvoiceCriteria grandTotalMin(BigDecimal value) {
        this.grandTotalMin = value;
        return this;
    }
    public InvoiceCriteria grandTotalMax(BigDecimal value) {
        this.grandTotalMax = value;
        return this;
    }
    public InvoiceCriteria currency(String value) {
        this.currency = value;
        return this;
    }
    public InvoiceCriteria issuedOnFrom(LocalDate value) {
        this.issuedOnFrom = value;
        return this;
    }
    public InvoiceCriteria issuedOnTo(LocalDate value) {
        this.issuedOnTo = value;
        return this;
    }
    public InvoiceCriteria costCenterCode(String value) {
        this.costCenterCode = value;
        return this;
    }
    public InvoiceCriteria dueOnFrom(LocalDate value) {
        this.dueOnFrom = value;
        return this;
    }
    public InvoiceCriteria dueOnTo(LocalDate value) {
        this.dueOnTo = value;
        return this;
    }
    public InvoiceCriteria paidOnFrom(LocalDate value) {
        this.paidOnFrom = value;
        return this;
    }
    public InvoiceCriteria paidOnTo(LocalDate value) {
        this.paidOnTo = value;
        return this;
    }
    public InvoiceCriteria paidAmountMin(BigDecimal value) {
        this.paidAmountMin = value;
        return this;
    }
    public InvoiceCriteria paidAmountMax(BigDecimal value) {
        this.paidAmountMax = value;
        return this;
    }
    public InvoiceCriteria paymentMethod(String value) {
        this.paymentMethod = value;
        return this;
    }
    public InvoiceCriteria paymentReference(String value) {
        this.paymentReference = value;
        return this;
    }
    public InvoiceCriteria customerIdMin(Long value) {
        this.customerIdMin = value;
        return this;
    }
    public InvoiceCriteria customerIdMax(Long value) {
        this.customerIdMax = value;
        return this;
    }
    public InvoiceCriteria billingEmail(String value) {
        this.billingEmail = value;
        return this;
    }
    public InvoiceCriteria purchaseOrderNumber(String value) {
        this.purchaseOrderNumber = value;
        return this;
    }
    public InvoiceCriteria creditNoteRef(String value) {
        this.creditNoteRef = value;
        return this;
    }
    public InvoiceCriteria exportedAtFrom(LocalDateTime value) {
        this.exportedAtFrom = value;
        return this;
    }
    public InvoiceCriteria exportedAtTo(LocalDateTime value) {
        this.exportedAtTo = value;
        return this;
    }
    public InvoiceCriteria ledgerCode(String value) {
        this.ledgerCode = value;
        return this;
    }
    public InvoiceCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public InvoiceCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public InvoiceCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public InvoiceCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public InvoiceCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public InvoiceCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public InvoiceCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public InvoiceCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public InvoiceCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public InvoiceCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public InvoiceCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (workOrderIdMin != null) {
            where.add("work_order_id >= ?");
            args.add(workOrderIdMin);
        }
        if (workOrderIdMax != null) {
            where.add("work_order_id <= ?");
            args.add(workOrderIdMax);
        }
        if (invoiceNumber != null && !invoiceNumber.isBlank()) {
            where.add("LOWER(invoice_number) LIKE ?");
            args.add("%" + invoiceNumber.trim().toLowerCase() + "%");
        }
        if (status != null && !status.isBlank()) {
            where.add("LOWER(status) LIKE ?");
            args.add("%" + status.trim().toLowerCase() + "%");
        }
        if (labourTotalMin != null) {
            where.add("labour_total >= ?");
            args.add(labourTotalMin);
        }
        if (labourTotalMax != null) {
            where.add("labour_total <= ?");
            args.add(labourTotalMax);
        }
        if (partsTotalMin != null) {
            where.add("parts_total >= ?");
            args.add(partsTotalMin);
        }
        if (partsTotalMax != null) {
            where.add("parts_total <= ?");
            args.add(partsTotalMax);
        }
        if (taxTotalMin != null) {
            where.add("tax_total >= ?");
            args.add(taxTotalMin);
        }
        if (taxTotalMax != null) {
            where.add("tax_total <= ?");
            args.add(taxTotalMax);
        }
        if (grandTotalMin != null) {
            where.add("grand_total >= ?");
            args.add(grandTotalMin);
        }
        if (grandTotalMax != null) {
            where.add("grand_total <= ?");
            args.add(grandTotalMax);
        }
        if (currency != null && !currency.isBlank()) {
            where.add("LOWER(currency) LIKE ?");
            args.add("%" + currency.trim().toLowerCase() + "%");
        }
        if (issuedOnFrom != null) {
            where.add("issued_on >= ?");
            args.add(java.sql.Date.valueOf(issuedOnFrom));
        }
        if (issuedOnTo != null) {
            where.add("issued_on <= ?");
            args.add(java.sql.Date.valueOf(issuedOnTo));
        }
        if (costCenterCode != null && !costCenterCode.isBlank()) {
            where.add("LOWER(cost_center_code) LIKE ?");
            args.add("%" + costCenterCode.trim().toLowerCase() + "%");
        }
        if (dueOnFrom != null) {
            where.add("due_on >= ?");
            args.add(java.sql.Date.valueOf(dueOnFrom));
        }
        if (dueOnTo != null) {
            where.add("due_on <= ?");
            args.add(java.sql.Date.valueOf(dueOnTo));
        }
        if (paidOnFrom != null) {
            where.add("paid_on >= ?");
            args.add(java.sql.Date.valueOf(paidOnFrom));
        }
        if (paidOnTo != null) {
            where.add("paid_on <= ?");
            args.add(java.sql.Date.valueOf(paidOnTo));
        }
        if (paidAmountMin != null) {
            where.add("paid_amount >= ?");
            args.add(paidAmountMin);
        }
        if (paidAmountMax != null) {
            where.add("paid_amount <= ?");
            args.add(paidAmountMax);
        }
        if (paymentMethod != null && !paymentMethod.isBlank()) {
            where.add("LOWER(payment_method) LIKE ?");
            args.add("%" + paymentMethod.trim().toLowerCase() + "%");
        }
        if (paymentReference != null && !paymentReference.isBlank()) {
            where.add("LOWER(payment_reference) LIKE ?");
            args.add("%" + paymentReference.trim().toLowerCase() + "%");
        }
        if (customerIdMin != null) {
            where.add("customer_id >= ?");
            args.add(customerIdMin);
        }
        if (customerIdMax != null) {
            where.add("customer_id <= ?");
            args.add(customerIdMax);
        }
        if (billingEmail != null && !billingEmail.isBlank()) {
            where.add("LOWER(billing_email) LIKE ?");
            args.add("%" + billingEmail.trim().toLowerCase() + "%");
        }
        if (purchaseOrderNumber != null && !purchaseOrderNumber.isBlank()) {
            where.add("LOWER(purchase_order_number) LIKE ?");
            args.add("%" + purchaseOrderNumber.trim().toLowerCase() + "%");
        }
        if (creditNoteRef != null && !creditNoteRef.isBlank()) {
            where.add("LOWER(credit_note_ref) LIKE ?");
            args.add("%" + creditNoteRef.trim().toLowerCase() + "%");
        }
        if (exportedAtFrom != null) {
            where.add("exported_at >= ?");
            args.add(java.sql.Timestamp.valueOf(exportedAtFrom));
        }
        if (exportedAtTo != null) {
            where.add("exported_at <= ?");
            args.add(java.sql.Timestamp.valueOf(exportedAtTo));
        }
        if (ledgerCode != null && !ledgerCode.isBlank()) {
            where.add("LOWER(ledger_code) LIKE ?");
            args.add("%" + ledgerCode.trim().toLowerCase() + "%");
        }
        if (createdBy != null && !createdBy.isBlank()) {
            where.add("LOWER(created_by) LIKE ?");
            args.add("%" + createdBy.trim().toLowerCase() + "%");
        }
        if (updatedBy != null && !updatedBy.isBlank()) {
            where.add("LOWER(updated_by) LIKE ?");
            args.add("%" + updatedBy.trim().toLowerCase() + "%");
        }
        if (lastModifiedAtFrom != null) {
            where.add("last_modified_at >= ?");
            args.add(java.sql.Timestamp.valueOf(lastModifiedAtFrom));
        }
        if (lastModifiedAtTo != null) {
            where.add("last_modified_at <= ?");
            args.add(java.sql.Timestamp.valueOf(lastModifiedAtTo));
        }
        if (versionNoMin != null) {
            where.add("version_no >= ?");
            args.add(versionNoMin);
        }
        if (versionNoMax != null) {
            where.add("version_no <= ?");
            args.add(versionNoMax);
        }
        if (sourceSystem != null && !sourceSystem.isBlank()) {
            where.add("LOWER(source_system) LIKE ?");
            args.add("%" + sourceSystem.trim().toLowerCase() + "%");
        }
        if (externalRef != null && !externalRef.isBlank()) {
            where.add("LOWER(external_ref) LIKE ?");
            args.add("%" + externalRef.trim().toLowerCase() + "%");
        }
        if (tenantCode != null && !tenantCode.isBlank()) {
            where.add("LOWER(tenant_code) LIKE ?");
            args.add("%" + tenantCode.trim().toLowerCase() + "%");
        }
        StringBuilder sql = new StringBuilder();
        if (!where.isEmpty()) {
            sql.append(" WHERE ").append(String.join(" AND ", where));
        }
        sql.append(" ORDER BY ").append(orderBy).append(descending ? " DESC" : " ASC");
        sql.append(" LIMIT ?");
        args.add(limit);
        return sql.toString();
    }
}
