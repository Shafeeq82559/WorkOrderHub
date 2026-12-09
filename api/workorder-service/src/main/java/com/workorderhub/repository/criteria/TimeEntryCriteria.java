package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching time_entries. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class TimeEntryCriteria {

    private Long workOrderIdMin;
    private Long workOrderIdMax;
    private Long technicianIdMin;
    private Long technicianIdMax;
    private LocalDate workDateFrom;
    private LocalDate workDateTo;
    private BigDecimal hoursMin;
    private BigDecimal hoursMax;
    private String notes;
    private LocalDateTime startTimeFrom;
    private LocalDateTime startTimeTo;
    private LocalDateTime endTimeFrom;
    private LocalDateTime endTimeTo;
    private Long travelMinutesMin;
    private Long travelMinutesMax;
    private String entryType;
    private String approvedBy;
    private LocalDateTime approvedAtFrom;
    private LocalDateTime approvedAtTo;
    private BigDecimal mileageMin;
    private BigDecimal mileageMax;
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

    public TimeEntryCriteria workOrderIdMin(Long value) {
        this.workOrderIdMin = value;
        return this;
    }
    public TimeEntryCriteria workOrderIdMax(Long value) {
        this.workOrderIdMax = value;
        return this;
    }
    public TimeEntryCriteria technicianIdMin(Long value) {
        this.technicianIdMin = value;
        return this;
    }
    public TimeEntryCriteria technicianIdMax(Long value) {
        this.technicianIdMax = value;
        return this;
    }
    public TimeEntryCriteria workDateFrom(LocalDate value) {
        this.workDateFrom = value;
        return this;
    }
    public TimeEntryCriteria workDateTo(LocalDate value) {
        this.workDateTo = value;
        return this;
    }
    public TimeEntryCriteria hoursMin(BigDecimal value) {
        this.hoursMin = value;
        return this;
    }
    public TimeEntryCriteria hoursMax(BigDecimal value) {
        this.hoursMax = value;
        return this;
    }
    public TimeEntryCriteria notes(String value) {
        this.notes = value;
        return this;
    }
    public TimeEntryCriteria startTimeFrom(LocalDateTime value) {
        this.startTimeFrom = value;
        return this;
    }
    public TimeEntryCriteria startTimeTo(LocalDateTime value) {
        this.startTimeTo = value;
        return this;
    }
    public TimeEntryCriteria endTimeFrom(LocalDateTime value) {
        this.endTimeFrom = value;
        return this;
    }
    public TimeEntryCriteria endTimeTo(LocalDateTime value) {
        this.endTimeTo = value;
        return this;
    }
    public TimeEntryCriteria travelMinutesMin(Long value) {
        this.travelMinutesMin = value;
        return this;
    }
    public TimeEntryCriteria travelMinutesMax(Long value) {
        this.travelMinutesMax = value;
        return this;
    }
    public TimeEntryCriteria entryType(String value) {
        this.entryType = value;
        return this;
    }
    public TimeEntryCriteria approvedBy(String value) {
        this.approvedBy = value;
        return this;
    }
    public TimeEntryCriteria approvedAtFrom(LocalDateTime value) {
        this.approvedAtFrom = value;
        return this;
    }
    public TimeEntryCriteria approvedAtTo(LocalDateTime value) {
        this.approvedAtTo = value;
        return this;
    }
    public TimeEntryCriteria mileageMin(BigDecimal value) {
        this.mileageMin = value;
        return this;
    }
    public TimeEntryCriteria mileageMax(BigDecimal value) {
        this.mileageMax = value;
        return this;
    }
    public TimeEntryCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public TimeEntryCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public TimeEntryCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public TimeEntryCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public TimeEntryCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public TimeEntryCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public TimeEntryCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public TimeEntryCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public TimeEntryCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public TimeEntryCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public TimeEntryCriteria limit(int value) {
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
        if (technicianIdMin != null) {
            where.add("technician_id >= ?");
            args.add(technicianIdMin);
        }
        if (technicianIdMax != null) {
            where.add("technician_id <= ?");
            args.add(technicianIdMax);
        }
        if (workDateFrom != null) {
            where.add("work_date >= ?");
            args.add(java.sql.Date.valueOf(workDateFrom));
        }
        if (workDateTo != null) {
            where.add("work_date <= ?");
            args.add(java.sql.Date.valueOf(workDateTo));
        }
        if (hoursMin != null) {
            where.add("hours >= ?");
            args.add(hoursMin);
        }
        if (hoursMax != null) {
            where.add("hours <= ?");
            args.add(hoursMax);
        }
        if (notes != null && !notes.isBlank()) {
            where.add("LOWER(notes) LIKE ?");
            args.add("%" + notes.trim().toLowerCase() + "%");
        }
        if (startTimeFrom != null) {
            where.add("start_time >= ?");
            args.add(java.sql.Timestamp.valueOf(startTimeFrom));
        }
        if (startTimeTo != null) {
            where.add("start_time <= ?");
            args.add(java.sql.Timestamp.valueOf(startTimeTo));
        }
        if (endTimeFrom != null) {
            where.add("end_time >= ?");
            args.add(java.sql.Timestamp.valueOf(endTimeFrom));
        }
        if (endTimeTo != null) {
            where.add("end_time <= ?");
            args.add(java.sql.Timestamp.valueOf(endTimeTo));
        }
        if (travelMinutesMin != null) {
            where.add("travel_minutes >= ?");
            args.add(travelMinutesMin);
        }
        if (travelMinutesMax != null) {
            where.add("travel_minutes <= ?");
            args.add(travelMinutesMax);
        }
        if (entryType != null && !entryType.isBlank()) {
            where.add("LOWER(entry_type) LIKE ?");
            args.add("%" + entryType.trim().toLowerCase() + "%");
        }
        if (approvedBy != null && !approvedBy.isBlank()) {
            where.add("LOWER(approved_by) LIKE ?");
            args.add("%" + approvedBy.trim().toLowerCase() + "%");
        }
        if (approvedAtFrom != null) {
            where.add("approved_at >= ?");
            args.add(java.sql.Timestamp.valueOf(approvedAtFrom));
        }
        if (approvedAtTo != null) {
            where.add("approved_at <= ?");
            args.add(java.sql.Timestamp.valueOf(approvedAtTo));
        }
        if (mileageMin != null) {
            where.add("mileage >= ?");
            args.add(mileageMin);
        }
        if (mileageMax != null) {
            where.add("mileage <= ?");
            args.add(mileageMax);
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
