package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching part_usages. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class PartUsageCriteria {

    private Long workOrderIdMin;
    private Long workOrderIdMax;
    private String partSku;
    private BigDecimal unitPriceMin;
    private BigDecimal unitPriceMax;
    private String description;
    private String warehouse;
    private String reservationRef;
    private String fittedBy;
    private LocalDateTime fittedAtFrom;
    private LocalDateTime fittedAtTo;
    private Long returnedQuantityMin;
    private Long returnedQuantityMax;
    private BigDecimal costPriceMin;
    private BigDecimal costPriceMax;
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

    public PartUsageCriteria workOrderIdMin(Long value) {
        this.workOrderIdMin = value;
        return this;
    }
    public PartUsageCriteria workOrderIdMax(Long value) {
        this.workOrderIdMax = value;
        return this;
    }
    public PartUsageCriteria partSku(String value) {
        this.partSku = value;
        return this;
    }
    public PartUsageCriteria unitPriceMin(BigDecimal value) {
        this.unitPriceMin = value;
        return this;
    }
    public PartUsageCriteria unitPriceMax(BigDecimal value) {
        this.unitPriceMax = value;
        return this;
    }
    public PartUsageCriteria description(String value) {
        this.description = value;
        return this;
    }
    public PartUsageCriteria warehouse(String value) {
        this.warehouse = value;
        return this;
    }
    public PartUsageCriteria reservationRef(String value) {
        this.reservationRef = value;
        return this;
    }
    public PartUsageCriteria fittedBy(String value) {
        this.fittedBy = value;
        return this;
    }
    public PartUsageCriteria fittedAtFrom(LocalDateTime value) {
        this.fittedAtFrom = value;
        return this;
    }
    public PartUsageCriteria fittedAtTo(LocalDateTime value) {
        this.fittedAtTo = value;
        return this;
    }
    public PartUsageCriteria returnedQuantityMin(Long value) {
        this.returnedQuantityMin = value;
        return this;
    }
    public PartUsageCriteria returnedQuantityMax(Long value) {
        this.returnedQuantityMax = value;
        return this;
    }
    public PartUsageCriteria costPriceMin(BigDecimal value) {
        this.costPriceMin = value;
        return this;
    }
    public PartUsageCriteria costPriceMax(BigDecimal value) {
        this.costPriceMax = value;
        return this;
    }
    public PartUsageCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public PartUsageCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public PartUsageCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public PartUsageCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public PartUsageCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public PartUsageCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public PartUsageCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public PartUsageCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public PartUsageCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public PartUsageCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public PartUsageCriteria limit(int value) {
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
        if (partSku != null && !partSku.isBlank()) {
            where.add("LOWER(part_sku) LIKE ?");
            args.add("%" + partSku.trim().toLowerCase() + "%");
        }
        if (unitPriceMin != null) {
            where.add("unit_price >= ?");
            args.add(unitPriceMin);
        }
        if (unitPriceMax != null) {
            where.add("unit_price <= ?");
            args.add(unitPriceMax);
        }
        if (description != null && !description.isBlank()) {
            where.add("LOWER(description) LIKE ?");
            args.add("%" + description.trim().toLowerCase() + "%");
        }
        if (warehouse != null && !warehouse.isBlank()) {
            where.add("LOWER(warehouse) LIKE ?");
            args.add("%" + warehouse.trim().toLowerCase() + "%");
        }
        if (reservationRef != null && !reservationRef.isBlank()) {
            where.add("LOWER(reservation_ref) LIKE ?");
            args.add("%" + reservationRef.trim().toLowerCase() + "%");
        }
        if (fittedBy != null && !fittedBy.isBlank()) {
            where.add("LOWER(fitted_by) LIKE ?");
            args.add("%" + fittedBy.trim().toLowerCase() + "%");
        }
        if (fittedAtFrom != null) {
            where.add("fitted_at >= ?");
            args.add(java.sql.Timestamp.valueOf(fittedAtFrom));
        }
        if (fittedAtTo != null) {
            where.add("fitted_at <= ?");
            args.add(java.sql.Timestamp.valueOf(fittedAtTo));
        }
        if (returnedQuantityMin != null) {
            where.add("returned_quantity >= ?");
            args.add(returnedQuantityMin);
        }
        if (returnedQuantityMax != null) {
            where.add("returned_quantity <= ?");
            args.add(returnedQuantityMax);
        }
        if (costPriceMin != null) {
            where.add("cost_price >= ?");
            args.add(costPriceMin);
        }
        if (costPriceMax != null) {
            where.add("cost_price <= ?");
            args.add(costPriceMax);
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
