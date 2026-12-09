package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching technicians. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class TechnicianCriteria {

    private String fullName;
    private String email;
    private Long crewIdMin;
    private Long crewIdMax;
    private BigDecimal hourlyRateMin;
    private BigDecimal hourlyRateMax;
    private String homeRegion;
    private String phone;
    private String mobile;
    private String employeeNumber;
    private LocalDate startDateFrom;
    private LocalDate startDateTo;
    private String vanRegistration;
    private LocalDate drivingLicenceCheckedFrom;
    private LocalDate drivingLicenceCheckedTo;
    private String supervisorEmail;
    private String contractType;
    private String payrollRef;
    private String emergencyContact;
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

    public TechnicianCriteria fullName(String value) {
        this.fullName = value;
        return this;
    }
    public TechnicianCriteria email(String value) {
        this.email = value;
        return this;
    }
    public TechnicianCriteria crewIdMin(Long value) {
        this.crewIdMin = value;
        return this;
    }
    public TechnicianCriteria crewIdMax(Long value) {
        this.crewIdMax = value;
        return this;
    }
    public TechnicianCriteria hourlyRateMin(BigDecimal value) {
        this.hourlyRateMin = value;
        return this;
    }
    public TechnicianCriteria hourlyRateMax(BigDecimal value) {
        this.hourlyRateMax = value;
        return this;
    }
    public TechnicianCriteria homeRegion(String value) {
        this.homeRegion = value;
        return this;
    }
    public TechnicianCriteria phone(String value) {
        this.phone = value;
        return this;
    }
    public TechnicianCriteria mobile(String value) {
        this.mobile = value;
        return this;
    }
    public TechnicianCriteria employeeNumber(String value) {
        this.employeeNumber = value;
        return this;
    }
    public TechnicianCriteria startDateFrom(LocalDate value) {
        this.startDateFrom = value;
        return this;
    }
    public TechnicianCriteria startDateTo(LocalDate value) {
        this.startDateTo = value;
        return this;
    }
    public TechnicianCriteria vanRegistration(String value) {
        this.vanRegistration = value;
        return this;
    }
    public TechnicianCriteria drivingLicenceCheckedFrom(LocalDate value) {
        this.drivingLicenceCheckedFrom = value;
        return this;
    }
    public TechnicianCriteria drivingLicenceCheckedTo(LocalDate value) {
        this.drivingLicenceCheckedTo = value;
        return this;
    }
    public TechnicianCriteria supervisorEmail(String value) {
        this.supervisorEmail = value;
        return this;
    }
    public TechnicianCriteria contractType(String value) {
        this.contractType = value;
        return this;
    }
    public TechnicianCriteria payrollRef(String value) {
        this.payrollRef = value;
        return this;
    }
    public TechnicianCriteria emergencyContact(String value) {
        this.emergencyContact = value;
        return this;
    }
    public TechnicianCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public TechnicianCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public TechnicianCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public TechnicianCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public TechnicianCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public TechnicianCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public TechnicianCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public TechnicianCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public TechnicianCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public TechnicianCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public TechnicianCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (fullName != null && !fullName.isBlank()) {
            where.add("LOWER(full_name) LIKE ?");
            args.add("%" + fullName.trim().toLowerCase() + "%");
        }
        if (email != null && !email.isBlank()) {
            where.add("LOWER(email) LIKE ?");
            args.add("%" + email.trim().toLowerCase() + "%");
        }
        if (crewIdMin != null) {
            where.add("crew_id >= ?");
            args.add(crewIdMin);
        }
        if (crewIdMax != null) {
            where.add("crew_id <= ?");
            args.add(crewIdMax);
        }
        if (hourlyRateMin != null) {
            where.add("hourly_rate >= ?");
            args.add(hourlyRateMin);
        }
        if (hourlyRateMax != null) {
            where.add("hourly_rate <= ?");
            args.add(hourlyRateMax);
        }
        if (homeRegion != null && !homeRegion.isBlank()) {
            where.add("LOWER(home_region) LIKE ?");
            args.add("%" + homeRegion.trim().toLowerCase() + "%");
        }
        if (phone != null && !phone.isBlank()) {
            where.add("LOWER(phone) LIKE ?");
            args.add("%" + phone.trim().toLowerCase() + "%");
        }
        if (mobile != null && !mobile.isBlank()) {
            where.add("LOWER(mobile) LIKE ?");
            args.add("%" + mobile.trim().toLowerCase() + "%");
        }
        if (employeeNumber != null && !employeeNumber.isBlank()) {
            where.add("LOWER(employee_number) LIKE ?");
            args.add("%" + employeeNumber.trim().toLowerCase() + "%");
        }
        if (startDateFrom != null) {
            where.add("start_date >= ?");
            args.add(java.sql.Date.valueOf(startDateFrom));
        }
        if (startDateTo != null) {
            where.add("start_date <= ?");
            args.add(java.sql.Date.valueOf(startDateTo));
        }
        if (vanRegistration != null && !vanRegistration.isBlank()) {
            where.add("LOWER(van_registration) LIKE ?");
            args.add("%" + vanRegistration.trim().toLowerCase() + "%");
        }
        if (drivingLicenceCheckedFrom != null) {
            where.add("driving_licence_checked >= ?");
            args.add(java.sql.Date.valueOf(drivingLicenceCheckedFrom));
        }
        if (drivingLicenceCheckedTo != null) {
            where.add("driving_licence_checked <= ?");
            args.add(java.sql.Date.valueOf(drivingLicenceCheckedTo));
        }
        if (supervisorEmail != null && !supervisorEmail.isBlank()) {
            where.add("LOWER(supervisor_email) LIKE ?");
            args.add("%" + supervisorEmail.trim().toLowerCase() + "%");
        }
        if (contractType != null && !contractType.isBlank()) {
            where.add("LOWER(contract_type) LIKE ?");
            args.add("%" + contractType.trim().toLowerCase() + "%");
        }
        if (payrollRef != null && !payrollRef.isBlank()) {
            where.add("LOWER(payroll_ref) LIKE ?");
            args.add("%" + payrollRef.trim().toLowerCase() + "%");
        }
        if (emergencyContact != null && !emergencyContact.isBlank()) {
            where.add("LOWER(emergency_contact) LIKE ?");
            args.add("%" + emergencyContact.trim().toLowerCase() + "%");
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
