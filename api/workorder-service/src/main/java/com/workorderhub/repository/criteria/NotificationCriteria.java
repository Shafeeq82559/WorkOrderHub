package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching notifications. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class NotificationCriteria {

    private String recipientEmail;
    private String channel;
    private String subject;
    private String body;
    private String status;
    private LocalDateTime createdAtFrom;
    private LocalDateTime createdAtTo;
    private LocalDateTime sentAtFrom;
    private LocalDateTime sentAtTo;
    private String templateCode;
    private Long attemptsMin;
    private Long attemptsMax;
    private String lastError;
    private String relatedEntityType;
    private Long relatedEntityIdMin;
    private Long relatedEntityIdMax;
    private String priority;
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

    public NotificationCriteria recipientEmail(String value) {
        this.recipientEmail = value;
        return this;
    }
    public NotificationCriteria channel(String value) {
        this.channel = value;
        return this;
    }
    public NotificationCriteria subject(String value) {
        this.subject = value;
        return this;
    }
    public NotificationCriteria body(String value) {
        this.body = value;
        return this;
    }
    public NotificationCriteria status(String value) {
        this.status = value;
        return this;
    }
    public NotificationCriteria createdAtFrom(LocalDateTime value) {
        this.createdAtFrom = value;
        return this;
    }
    public NotificationCriteria createdAtTo(LocalDateTime value) {
        this.createdAtTo = value;
        return this;
    }
    public NotificationCriteria sentAtFrom(LocalDateTime value) {
        this.sentAtFrom = value;
        return this;
    }
    public NotificationCriteria sentAtTo(LocalDateTime value) {
        this.sentAtTo = value;
        return this;
    }
    public NotificationCriteria templateCode(String value) {
        this.templateCode = value;
        return this;
    }
    public NotificationCriteria attemptsMin(Long value) {
        this.attemptsMin = value;
        return this;
    }
    public NotificationCriteria attemptsMax(Long value) {
        this.attemptsMax = value;
        return this;
    }
    public NotificationCriteria lastError(String value) {
        this.lastError = value;
        return this;
    }
    public NotificationCriteria relatedEntityType(String value) {
        this.relatedEntityType = value;
        return this;
    }
    public NotificationCriteria relatedEntityIdMin(Long value) {
        this.relatedEntityIdMin = value;
        return this;
    }
    public NotificationCriteria relatedEntityIdMax(Long value) {
        this.relatedEntityIdMax = value;
        return this;
    }
    public NotificationCriteria priority(String value) {
        this.priority = value;
        return this;
    }
    public NotificationCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public NotificationCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public NotificationCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public NotificationCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public NotificationCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public NotificationCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public NotificationCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public NotificationCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public NotificationCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public NotificationCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public NotificationCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (recipientEmail != null && !recipientEmail.isBlank()) {
            where.add("LOWER(recipient_email) LIKE ?");
            args.add("%" + recipientEmail.trim().toLowerCase() + "%");
        }
        if (channel != null && !channel.isBlank()) {
            where.add("LOWER(channel) LIKE ?");
            args.add("%" + channel.trim().toLowerCase() + "%");
        }
        if (subject != null && !subject.isBlank()) {
            where.add("LOWER(subject) LIKE ?");
            args.add("%" + subject.trim().toLowerCase() + "%");
        }
        if (body != null && !body.isBlank()) {
            where.add("LOWER(body) LIKE ?");
            args.add("%" + body.trim().toLowerCase() + "%");
        }
        if (status != null && !status.isBlank()) {
            where.add("LOWER(status) LIKE ?");
            args.add("%" + status.trim().toLowerCase() + "%");
        }
        if (createdAtFrom != null) {
            where.add("created_at >= ?");
            args.add(java.sql.Timestamp.valueOf(createdAtFrom));
        }
        if (createdAtTo != null) {
            where.add("created_at <= ?");
            args.add(java.sql.Timestamp.valueOf(createdAtTo));
        }
        if (sentAtFrom != null) {
            where.add("sent_at >= ?");
            args.add(java.sql.Timestamp.valueOf(sentAtFrom));
        }
        if (sentAtTo != null) {
            where.add("sent_at <= ?");
            args.add(java.sql.Timestamp.valueOf(sentAtTo));
        }
        if (templateCode != null && !templateCode.isBlank()) {
            where.add("LOWER(template_code) LIKE ?");
            args.add("%" + templateCode.trim().toLowerCase() + "%");
        }
        if (attemptsMin != null) {
            where.add("attempts >= ?");
            args.add(attemptsMin);
        }
        if (attemptsMax != null) {
            where.add("attempts <= ?");
            args.add(attemptsMax);
        }
        if (lastError != null && !lastError.isBlank()) {
            where.add("LOWER(last_error) LIKE ?");
            args.add("%" + lastError.trim().toLowerCase() + "%");
        }
        if (relatedEntityType != null && !relatedEntityType.isBlank()) {
            where.add("LOWER(related_entity_type) LIKE ?");
            args.add("%" + relatedEntityType.trim().toLowerCase() + "%");
        }
        if (relatedEntityIdMin != null) {
            where.add("related_entity_id >= ?");
            args.add(relatedEntityIdMin);
        }
        if (relatedEntityIdMax != null) {
            where.add("related_entity_id <= ?");
            args.add(relatedEntityIdMax);
        }
        if (priority != null && !priority.isBlank()) {
            where.add("LOWER(priority) LIKE ?");
            args.add("%" + priority.trim().toLowerCase() + "%");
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
