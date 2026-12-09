package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching customers. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class CustomerCriteria {

    private String name;
    private String accountCode;
    private String region;
    private LocalDateTime createdAtFrom;
    private LocalDateTime createdAtTo;
    private String legalName;
    private String vatNumber;
    private String billingEmail;
    private String billingAddress;
    private Long paymentTermsDaysMin;
    private Long paymentTermsDaysMax;
    private BigDecimal creditLimitMin;
    private BigDecimal creditLimitMax;
    private String accountManager;
    private String sector;
    private LocalDate contractStartFrom;
    private LocalDate contractStartTo;
    private LocalDate contractEndFrom;
    private LocalDate contractEndTo;
    private String slaTier;
    private String purchaseOrderRequired;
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

    public CustomerCriteria name(String value) {
        this.name = value;
        return this;
    }
    public CustomerCriteria accountCode(String value) {
        this.accountCode = value;
        return this;
    }
    public CustomerCriteria region(String value) {
        this.region = value;
        return this;
    }
    public CustomerCriteria createdAtFrom(LocalDateTime value) {
        this.createdAtFrom = value;
        return this;
    }
    public CustomerCriteria createdAtTo(LocalDateTime value) {
        this.createdAtTo = value;
        return this;
    }
    public CustomerCriteria legalName(String value) {
        this.legalName = value;
        return this;
    }
    public CustomerCriteria vatNumber(String value) {
        this.vatNumber = value;
        return this;
    }
    public CustomerCriteria billingEmail(String value) {
        this.billingEmail = value;
        return this;
    }
    public CustomerCriteria billingAddress(String value) {
        this.billingAddress = value;
        return this;
    }
    public CustomerCriteria paymentTermsDaysMin(Long value) {
        this.paymentTermsDaysMin = value;
        return this;
    }
    public CustomerCriteria paymentTermsDaysMax(Long value) {
        this.paymentTermsDaysMax = value;
        return this;
    }
    public CustomerCriteria creditLimitMin(BigDecimal value) {
        this.creditLimitMin = value;
        return this;
    }
    public CustomerCriteria creditLimitMax(BigDecimal value) {
        this.creditLimitMax = value;
        return this;
    }
    public CustomerCriteria accountManager(String value) {
        this.accountManager = value;
        return this;
    }
    public CustomerCriteria sector(String value) {
        this.sector = value;
        return this;
    }
    public CustomerCriteria contractStartFrom(LocalDate value) {
        this.contractStartFrom = value;
        return this;
    }
    public CustomerCriteria contractStartTo(LocalDate value) {
        this.contractStartTo = value;
        return this;
    }
    public CustomerCriteria contractEndFrom(LocalDate value) {
        this.contractEndFrom = value;
        return this;
    }
    public CustomerCriteria contractEndTo(LocalDate value) {
        this.contractEndTo = value;
        return this;
    }
    public CustomerCriteria slaTier(String value) {
        this.slaTier = value;
        return this;
    }
    public CustomerCriteria purchaseOrderRequired(String value) {
        this.purchaseOrderRequired = value;
        return this;
    }
    public CustomerCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public CustomerCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public CustomerCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public CustomerCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public CustomerCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public CustomerCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public CustomerCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public CustomerCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public CustomerCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public CustomerCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public CustomerCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (name != null && !name.isBlank()) {
            where.add("LOWER(name) LIKE ?");
            args.add("%" + name.trim().toLowerCase() + "%");
        }
        if (accountCode != null && !accountCode.isBlank()) {
            where.add("LOWER(account_code) LIKE ?");
            args.add("%" + accountCode.trim().toLowerCase() + "%");
        }
        if (region != null && !region.isBlank()) {
            where.add("LOWER(region) LIKE ?");
            args.add("%" + region.trim().toLowerCase() + "%");
        }
        if (createdAtFrom != null) {
            where.add("created_at >= ?");
            args.add(java.sql.Timestamp.valueOf(createdAtFrom));
        }
        if (createdAtTo != null) {
            where.add("created_at <= ?");
            args.add(java.sql.Timestamp.valueOf(createdAtTo));
        }
        if (legalName != null && !legalName.isBlank()) {
            where.add("LOWER(legal_name) LIKE ?");
            args.add("%" + legalName.trim().toLowerCase() + "%");
        }
        if (vatNumber != null && !vatNumber.isBlank()) {
            where.add("LOWER(vat_number) LIKE ?");
            args.add("%" + vatNumber.trim().toLowerCase() + "%");
        }
        if (billingEmail != null && !billingEmail.isBlank()) {
            where.add("LOWER(billing_email) LIKE ?");
            args.add("%" + billingEmail.trim().toLowerCase() + "%");
        }
        if (billingAddress != null && !billingAddress.isBlank()) {
            where.add("LOWER(billing_address) LIKE ?");
            args.add("%" + billingAddress.trim().toLowerCase() + "%");
        }
        if (paymentTermsDaysMin != null) {
            where.add("payment_terms_days >= ?");
            args.add(paymentTermsDaysMin);
        }
        if (paymentTermsDaysMax != null) {
            where.add("payment_terms_days <= ?");
            args.add(paymentTermsDaysMax);
        }
        if (creditLimitMin != null) {
            where.add("credit_limit >= ?");
            args.add(creditLimitMin);
        }
        if (creditLimitMax != null) {
            where.add("credit_limit <= ?");
            args.add(creditLimitMax);
        }
        if (accountManager != null && !accountManager.isBlank()) {
            where.add("LOWER(account_manager) LIKE ?");
            args.add("%" + accountManager.trim().toLowerCase() + "%");
        }
        if (sector != null && !sector.isBlank()) {
            where.add("LOWER(sector) LIKE ?");
            args.add("%" + sector.trim().toLowerCase() + "%");
        }
        if (contractStartFrom != null) {
            where.add("contract_start >= ?");
            args.add(java.sql.Date.valueOf(contractStartFrom));
        }
        if (contractStartTo != null) {
            where.add("contract_start <= ?");
            args.add(java.sql.Date.valueOf(contractStartTo));
        }
        if (contractEndFrom != null) {
            where.add("contract_end >= ?");
            args.add(java.sql.Date.valueOf(contractEndFrom));
        }
        if (contractEndTo != null) {
            where.add("contract_end <= ?");
            args.add(java.sql.Date.valueOf(contractEndTo));
        }
        if (slaTier != null && !slaTier.isBlank()) {
            where.add("LOWER(sla_tier) LIKE ?");
            args.add("%" + slaTier.trim().toLowerCase() + "%");
        }
        if (purchaseOrderRequired != null && !purchaseOrderRequired.isBlank()) {
            where.add("LOWER(purchase_order_required) LIKE ?");
            args.add("%" + purchaseOrderRequired.trim().toLowerCase() + "%");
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
