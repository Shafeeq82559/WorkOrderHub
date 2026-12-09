package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching sites. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class SiteCriteria {

    private Long customerIdMin;
    private Long customerIdMax;
    private String name;
    private String addressLine;
    private String city;
    private String postcode;
    private String siteManager;
    private LocalDateTime createdAtFrom;
    private LocalDateTime createdAtTo;
    private String addressLine2;
    private String county;
    private String country;
    private BigDecimal latitudeMin;
    private BigDecimal latitudeMax;
    private BigDecimal longitudeMin;
    private BigDecimal longitudeMax;
    private BigDecimal floorAreaMin;
    private BigDecimal floorAreaMax;
    private String buildingType;
    private String openingHours;
    private String accessNotes;
    private String keyHolder;
    private String keyHolderPhone;
    private String region;
    private String costCenterCode;
    private String listedBuilding;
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

    public SiteCriteria customerIdMin(Long value) {
        this.customerIdMin = value;
        return this;
    }
    public SiteCriteria customerIdMax(Long value) {
        this.customerIdMax = value;
        return this;
    }
    public SiteCriteria name(String value) {
        this.name = value;
        return this;
    }
    public SiteCriteria addressLine(String value) {
        this.addressLine = value;
        return this;
    }
    public SiteCriteria city(String value) {
        this.city = value;
        return this;
    }
    public SiteCriteria postcode(String value) {
        this.postcode = value;
        return this;
    }
    public SiteCriteria siteManager(String value) {
        this.siteManager = value;
        return this;
    }
    public SiteCriteria createdAtFrom(LocalDateTime value) {
        this.createdAtFrom = value;
        return this;
    }
    public SiteCriteria createdAtTo(LocalDateTime value) {
        this.createdAtTo = value;
        return this;
    }
    public SiteCriteria addressLine2(String value) {
        this.addressLine2 = value;
        return this;
    }
    public SiteCriteria county(String value) {
        this.county = value;
        return this;
    }
    public SiteCriteria country(String value) {
        this.country = value;
        return this;
    }
    public SiteCriteria latitudeMin(BigDecimal value) {
        this.latitudeMin = value;
        return this;
    }
    public SiteCriteria latitudeMax(BigDecimal value) {
        this.latitudeMax = value;
        return this;
    }
    public SiteCriteria longitudeMin(BigDecimal value) {
        this.longitudeMin = value;
        return this;
    }
    public SiteCriteria longitudeMax(BigDecimal value) {
        this.longitudeMax = value;
        return this;
    }
    public SiteCriteria floorAreaMin(BigDecimal value) {
        this.floorAreaMin = value;
        return this;
    }
    public SiteCriteria floorAreaMax(BigDecimal value) {
        this.floorAreaMax = value;
        return this;
    }
    public SiteCriteria buildingType(String value) {
        this.buildingType = value;
        return this;
    }
    public SiteCriteria openingHours(String value) {
        this.openingHours = value;
        return this;
    }
    public SiteCriteria accessNotes(String value) {
        this.accessNotes = value;
        return this;
    }
    public SiteCriteria keyHolder(String value) {
        this.keyHolder = value;
        return this;
    }
    public SiteCriteria keyHolderPhone(String value) {
        this.keyHolderPhone = value;
        return this;
    }
    public SiteCriteria region(String value) {
        this.region = value;
        return this;
    }
    public SiteCriteria costCenterCode(String value) {
        this.costCenterCode = value;
        return this;
    }
    public SiteCriteria listedBuilding(String value) {
        this.listedBuilding = value;
        return this;
    }
    public SiteCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public SiteCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public SiteCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public SiteCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public SiteCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public SiteCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public SiteCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public SiteCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public SiteCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public SiteCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public SiteCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (customerIdMin != null) {
            where.add("customer_id >= ?");
            args.add(customerIdMin);
        }
        if (customerIdMax != null) {
            where.add("customer_id <= ?");
            args.add(customerIdMax);
        }
        if (name != null && !name.isBlank()) {
            where.add("LOWER(name) LIKE ?");
            args.add("%" + name.trim().toLowerCase() + "%");
        }
        if (addressLine != null && !addressLine.isBlank()) {
            where.add("LOWER(address_line) LIKE ?");
            args.add("%" + addressLine.trim().toLowerCase() + "%");
        }
        if (city != null && !city.isBlank()) {
            where.add("LOWER(city) LIKE ?");
            args.add("%" + city.trim().toLowerCase() + "%");
        }
        if (postcode != null && !postcode.isBlank()) {
            where.add("LOWER(postcode) LIKE ?");
            args.add("%" + postcode.trim().toLowerCase() + "%");
        }
        if (siteManager != null && !siteManager.isBlank()) {
            where.add("LOWER(site_manager) LIKE ?");
            args.add("%" + siteManager.trim().toLowerCase() + "%");
        }
        if (createdAtFrom != null) {
            where.add("created_at >= ?");
            args.add(java.sql.Timestamp.valueOf(createdAtFrom));
        }
        if (createdAtTo != null) {
            where.add("created_at <= ?");
            args.add(java.sql.Timestamp.valueOf(createdAtTo));
        }
        if (addressLine2 != null && !addressLine2.isBlank()) {
            where.add("LOWER(address_line2) LIKE ?");
            args.add("%" + addressLine2.trim().toLowerCase() + "%");
        }
        if (county != null && !county.isBlank()) {
            where.add("LOWER(county) LIKE ?");
            args.add("%" + county.trim().toLowerCase() + "%");
        }
        if (country != null && !country.isBlank()) {
            where.add("LOWER(country) LIKE ?");
            args.add("%" + country.trim().toLowerCase() + "%");
        }
        if (latitudeMin != null) {
            where.add("latitude >= ?");
            args.add(latitudeMin);
        }
        if (latitudeMax != null) {
            where.add("latitude <= ?");
            args.add(latitudeMax);
        }
        if (longitudeMin != null) {
            where.add("longitude >= ?");
            args.add(longitudeMin);
        }
        if (longitudeMax != null) {
            where.add("longitude <= ?");
            args.add(longitudeMax);
        }
        if (floorAreaMin != null) {
            where.add("floor_area >= ?");
            args.add(floorAreaMin);
        }
        if (floorAreaMax != null) {
            where.add("floor_area <= ?");
            args.add(floorAreaMax);
        }
        if (buildingType != null && !buildingType.isBlank()) {
            where.add("LOWER(building_type) LIKE ?");
            args.add("%" + buildingType.trim().toLowerCase() + "%");
        }
        if (openingHours != null && !openingHours.isBlank()) {
            where.add("LOWER(opening_hours) LIKE ?");
            args.add("%" + openingHours.trim().toLowerCase() + "%");
        }
        if (accessNotes != null && !accessNotes.isBlank()) {
            where.add("LOWER(access_notes) LIKE ?");
            args.add("%" + accessNotes.trim().toLowerCase() + "%");
        }
        if (keyHolder != null && !keyHolder.isBlank()) {
            where.add("LOWER(key_holder) LIKE ?");
            args.add("%" + keyHolder.trim().toLowerCase() + "%");
        }
        if (keyHolderPhone != null && !keyHolderPhone.isBlank()) {
            where.add("LOWER(key_holder_phone) LIKE ?");
            args.add("%" + keyHolderPhone.trim().toLowerCase() + "%");
        }
        if (region != null && !region.isBlank()) {
            where.add("LOWER(region) LIKE ?");
            args.add("%" + region.trim().toLowerCase() + "%");
        }
        if (costCenterCode != null && !costCenterCode.isBlank()) {
            where.add("LOWER(cost_center_code) LIKE ?");
            args.add("%" + costCenterCode.trim().toLowerCase() + "%");
        }
        if (listedBuilding != null && !listedBuilding.isBlank()) {
            where.add("LOWER(listed_building) LIKE ?");
            args.add("%" + listedBuilding.trim().toLowerCase() + "%");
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
