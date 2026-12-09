package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching attachments. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class AttachmentCriteria {

    private Long workOrderIdMin;
    private Long workOrderIdMax;
    private String fileName;
    private String contentType;
    private String storageKey;
    private String uploadedBy;
    private LocalDateTime uploadedAtFrom;
    private LocalDateTime uploadedAtTo;
    private String checksum;
    private String scanStatus;
    private String description;
    private LocalDateTime deletedAtFrom;
    private LocalDateTime deletedAtTo;
    private String thumbnailKey;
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

    public AttachmentCriteria workOrderIdMin(Long value) {
        this.workOrderIdMin = value;
        return this;
    }
    public AttachmentCriteria workOrderIdMax(Long value) {
        this.workOrderIdMax = value;
        return this;
    }
    public AttachmentCriteria fileName(String value) {
        this.fileName = value;
        return this;
    }
    public AttachmentCriteria contentType(String value) {
        this.contentType = value;
        return this;
    }
    public AttachmentCriteria storageKey(String value) {
        this.storageKey = value;
        return this;
    }
    public AttachmentCriteria uploadedBy(String value) {
        this.uploadedBy = value;
        return this;
    }
    public AttachmentCriteria uploadedAtFrom(LocalDateTime value) {
        this.uploadedAtFrom = value;
        return this;
    }
    public AttachmentCriteria uploadedAtTo(LocalDateTime value) {
        this.uploadedAtTo = value;
        return this;
    }
    public AttachmentCriteria checksum(String value) {
        this.checksum = value;
        return this;
    }
    public AttachmentCriteria scanStatus(String value) {
        this.scanStatus = value;
        return this;
    }
    public AttachmentCriteria description(String value) {
        this.description = value;
        return this;
    }
    public AttachmentCriteria deletedAtFrom(LocalDateTime value) {
        this.deletedAtFrom = value;
        return this;
    }
    public AttachmentCriteria deletedAtTo(LocalDateTime value) {
        this.deletedAtTo = value;
        return this;
    }
    public AttachmentCriteria thumbnailKey(String value) {
        this.thumbnailKey = value;
        return this;
    }
    public AttachmentCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public AttachmentCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public AttachmentCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public AttachmentCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public AttachmentCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public AttachmentCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public AttachmentCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public AttachmentCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public AttachmentCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public AttachmentCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public AttachmentCriteria limit(int value) {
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
        if (fileName != null && !fileName.isBlank()) {
            where.add("LOWER(file_name) LIKE ?");
            args.add("%" + fileName.trim().toLowerCase() + "%");
        }
        if (contentType != null && !contentType.isBlank()) {
            where.add("LOWER(content_type) LIKE ?");
            args.add("%" + contentType.trim().toLowerCase() + "%");
        }
        if (storageKey != null && !storageKey.isBlank()) {
            where.add("LOWER(storage_key) LIKE ?");
            args.add("%" + storageKey.trim().toLowerCase() + "%");
        }
        if (uploadedBy != null && !uploadedBy.isBlank()) {
            where.add("LOWER(uploaded_by) LIKE ?");
            args.add("%" + uploadedBy.trim().toLowerCase() + "%");
        }
        if (uploadedAtFrom != null) {
            where.add("uploaded_at >= ?");
            args.add(java.sql.Timestamp.valueOf(uploadedAtFrom));
        }
        if (uploadedAtTo != null) {
            where.add("uploaded_at <= ?");
            args.add(java.sql.Timestamp.valueOf(uploadedAtTo));
        }
        if (checksum != null && !checksum.isBlank()) {
            where.add("LOWER(checksum) LIKE ?");
            args.add("%" + checksum.trim().toLowerCase() + "%");
        }
        if (scanStatus != null && !scanStatus.isBlank()) {
            where.add("LOWER(scan_status) LIKE ?");
            args.add("%" + scanStatus.trim().toLowerCase() + "%");
        }
        if (description != null && !description.isBlank()) {
            where.add("LOWER(description) LIKE ?");
            args.add("%" + description.trim().toLowerCase() + "%");
        }
        if (deletedAtFrom != null) {
            where.add("deleted_at >= ?");
            args.add(java.sql.Timestamp.valueOf(deletedAtFrom));
        }
        if (deletedAtTo != null) {
            where.add("deleted_at <= ?");
            args.add(java.sql.Timestamp.valueOf(deletedAtTo));
        }
        if (thumbnailKey != null && !thumbnailKey.isBlank()) {
            where.add("LOWER(thumbnail_key) LIKE ?");
            args.add("%" + thumbnailKey.trim().toLowerCase() + "%");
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
