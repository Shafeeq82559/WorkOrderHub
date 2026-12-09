package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching audit_events. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class AuditEventCriteria {

    private String entityType;
    private Long entityIdMin;
    private Long entityIdMax;
    private String action;
    private String actor;
    private String detail;
    private LocalDateTime occurredAtFrom;
    private LocalDateTime occurredAtTo;
    private String ipAddress;
    private String userAgent;
    private String correlationId;
    private String previousValue;
    private String newValue;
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

    public AuditEventCriteria entityType(String value) {
        this.entityType = value;
        return this;
    }
    public AuditEventCriteria entityIdMin(Long value) {
        this.entityIdMin = value;
        return this;
    }
    public AuditEventCriteria entityIdMax(Long value) {
        this.entityIdMax = value;
        return this;
    }
    public AuditEventCriteria action(String value) {
        this.action = value;
        return this;
    }
    public AuditEventCriteria actor(String value) {
        this.actor = value;
        return this;
    }
    public AuditEventCriteria detail(String value) {
        this.detail = value;
        return this;
    }
    public AuditEventCriteria occurredAtFrom(LocalDateTime value) {
        this.occurredAtFrom = value;
        return this;
    }
    public AuditEventCriteria occurredAtTo(LocalDateTime value) {
        this.occurredAtTo = value;
        return this;
    }
    public AuditEventCriteria ipAddress(String value) {
        this.ipAddress = value;
        return this;
    }
    public AuditEventCriteria userAgent(String value) {
        this.userAgent = value;
        return this;
    }
    public AuditEventCriteria correlationId(String value) {
        this.correlationId = value;
        return this;
    }
    public AuditEventCriteria previousValue(String value) {
        this.previousValue = value;
        return this;
    }
    public AuditEventCriteria newValue(String value) {
        this.newValue = value;
        return this;
    }
    public AuditEventCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public AuditEventCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public AuditEventCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public AuditEventCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public AuditEventCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public AuditEventCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public AuditEventCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public AuditEventCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public AuditEventCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public AuditEventCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public AuditEventCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (entityType != null && !entityType.isBlank()) {
            where.add("LOWER(entity_type) LIKE ?");
            args.add("%" + entityType.trim().toLowerCase() + "%");
        }
        if (entityIdMin != null) {
            where.add("entity_id >= ?");
            args.add(entityIdMin);
        }
        if (entityIdMax != null) {
            where.add("entity_id <= ?");
            args.add(entityIdMax);
        }
        if (action != null && !action.isBlank()) {
            where.add("LOWER(action) LIKE ?");
            args.add("%" + action.trim().toLowerCase() + "%");
        }
        if (actor != null && !actor.isBlank()) {
            where.add("LOWER(actor) LIKE ?");
            args.add("%" + actor.trim().toLowerCase() + "%");
        }
        if (detail != null && !detail.isBlank()) {
            where.add("LOWER(detail) LIKE ?");
            args.add("%" + detail.trim().toLowerCase() + "%");
        }
        if (occurredAtFrom != null) {
            where.add("occurred_at >= ?");
            args.add(java.sql.Timestamp.valueOf(occurredAtFrom));
        }
        if (occurredAtTo != null) {
            where.add("occurred_at <= ?");
            args.add(java.sql.Timestamp.valueOf(occurredAtTo));
        }
        if (ipAddress != null && !ipAddress.isBlank()) {
            where.add("LOWER(ip_address) LIKE ?");
            args.add("%" + ipAddress.trim().toLowerCase() + "%");
        }
        if (userAgent != null && !userAgent.isBlank()) {
            where.add("LOWER(user_agent) LIKE ?");
            args.add("%" + userAgent.trim().toLowerCase() + "%");
        }
        if (correlationId != null && !correlationId.isBlank()) {
            where.add("LOWER(correlation_id) LIKE ?");
            args.add("%" + correlationId.trim().toLowerCase() + "%");
        }
        if (previousValue != null && !previousValue.isBlank()) {
            where.add("LOWER(previous_value) LIKE ?");
            args.add("%" + previousValue.trim().toLowerCase() + "%");
        }
        if (newValue != null && !newValue.isBlank()) {
            where.add("LOWER(new_value) LIKE ?");
            args.add("%" + newValue.trim().toLowerCase() + "%");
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
