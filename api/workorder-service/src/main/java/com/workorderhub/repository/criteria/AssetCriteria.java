package com.workorderhub.repository.criteria;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Optional filters for searching assets. Unset fields are ignored. Builds a parameterised WHERE clause.
 */
public class AssetCriteria {

    private Long siteIdMin;
    private Long siteIdMax;
    private String assetTag;
    private String category;
    private String manufacturer;
    private String model;
    private String serialNumber;
    private LocalDate installedOnFrom;
    private LocalDate installedOnTo;
    private String status;
    private String description;
    private String locationInSite;
    private LocalDate warrantyUntilFrom;
    private LocalDate warrantyUntilTo;
    private LocalDate lastServicedOnFrom;
    private LocalDate lastServicedOnTo;
    private LocalDate nextServiceDueFrom;
    private LocalDate nextServiceDueTo;
    private Long serviceIntervalDaysMin;
    private Long serviceIntervalDaysMax;
    private BigDecimal replacementCostMin;
    private BigDecimal replacementCostMax;
    private String criticality;
    private String barcode;
    private Long parentAssetIdMin;
    private Long parentAssetIdMax;
    private String refrigerantType;
    private String capacity;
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

    public AssetCriteria siteIdMin(Long value) {
        this.siteIdMin = value;
        return this;
    }
    public AssetCriteria siteIdMax(Long value) {
        this.siteIdMax = value;
        return this;
    }
    public AssetCriteria assetTag(String value) {
        this.assetTag = value;
        return this;
    }
    public AssetCriteria category(String value) {
        this.category = value;
        return this;
    }
    public AssetCriteria manufacturer(String value) {
        this.manufacturer = value;
        return this;
    }
    public AssetCriteria model(String value) {
        this.model = value;
        return this;
    }
    public AssetCriteria serialNumber(String value) {
        this.serialNumber = value;
        return this;
    }
    public AssetCriteria installedOnFrom(LocalDate value) {
        this.installedOnFrom = value;
        return this;
    }
    public AssetCriteria installedOnTo(LocalDate value) {
        this.installedOnTo = value;
        return this;
    }
    public AssetCriteria status(String value) {
        this.status = value;
        return this;
    }
    public AssetCriteria description(String value) {
        this.description = value;
        return this;
    }
    public AssetCriteria locationInSite(String value) {
        this.locationInSite = value;
        return this;
    }
    public AssetCriteria warrantyUntilFrom(LocalDate value) {
        this.warrantyUntilFrom = value;
        return this;
    }
    public AssetCriteria warrantyUntilTo(LocalDate value) {
        this.warrantyUntilTo = value;
        return this;
    }
    public AssetCriteria lastServicedOnFrom(LocalDate value) {
        this.lastServicedOnFrom = value;
        return this;
    }
    public AssetCriteria lastServicedOnTo(LocalDate value) {
        this.lastServicedOnTo = value;
        return this;
    }
    public AssetCriteria nextServiceDueFrom(LocalDate value) {
        this.nextServiceDueFrom = value;
        return this;
    }
    public AssetCriteria nextServiceDueTo(LocalDate value) {
        this.nextServiceDueTo = value;
        return this;
    }
    public AssetCriteria serviceIntervalDaysMin(Long value) {
        this.serviceIntervalDaysMin = value;
        return this;
    }
    public AssetCriteria serviceIntervalDaysMax(Long value) {
        this.serviceIntervalDaysMax = value;
        return this;
    }
    public AssetCriteria replacementCostMin(BigDecimal value) {
        this.replacementCostMin = value;
        return this;
    }
    public AssetCriteria replacementCostMax(BigDecimal value) {
        this.replacementCostMax = value;
        return this;
    }
    public AssetCriteria criticality(String value) {
        this.criticality = value;
        return this;
    }
    public AssetCriteria barcode(String value) {
        this.barcode = value;
        return this;
    }
    public AssetCriteria parentAssetIdMin(Long value) {
        this.parentAssetIdMin = value;
        return this;
    }
    public AssetCriteria parentAssetIdMax(Long value) {
        this.parentAssetIdMax = value;
        return this;
    }
    public AssetCriteria refrigerantType(String value) {
        this.refrigerantType = value;
        return this;
    }
    public AssetCriteria capacity(String value) {
        this.capacity = value;
        return this;
    }
    public AssetCriteria createdBy(String value) {
        this.createdBy = value;
        return this;
    }
    public AssetCriteria updatedBy(String value) {
        this.updatedBy = value;
        return this;
    }
    public AssetCriteria lastModifiedAtFrom(LocalDateTime value) {
        this.lastModifiedAtFrom = value;
        return this;
    }
    public AssetCriteria lastModifiedAtTo(LocalDateTime value) {
        this.lastModifiedAtTo = value;
        return this;
    }
    public AssetCriteria versionNoMin(Long value) {
        this.versionNoMin = value;
        return this;
    }
    public AssetCriteria versionNoMax(Long value) {
        this.versionNoMax = value;
        return this;
    }
    public AssetCriteria sourceSystem(String value) {
        this.sourceSystem = value;
        return this;
    }
    public AssetCriteria externalRef(String value) {
        this.externalRef = value;
        return this;
    }
    public AssetCriteria tenantCode(String value) {
        this.tenantCode = value;
        return this;
    }

    public AssetCriteria orderBy(String column, boolean desc) {
        if (!column.matches("[a-z_]+")) {
            throw new IllegalArgumentException("Bad sort column: " + column);
        }
        this.orderBy = column;
        this.descending = desc;
        return this;
    }

    public AssetCriteria limit(int value) {
        this.limit = Math.max(1, Math.min(value, 2000));
        return this;
    }

    /** Returns the SQL suffix ("WHERE ... ORDER BY ... LIMIT ?") and fills {@code args}. */
    public String toSql(List<Object> args) {
        List<String> where = new ArrayList<>();
        if (siteIdMin != null) {
            where.add("site_id >= ?");
            args.add(siteIdMin);
        }
        if (siteIdMax != null) {
            where.add("site_id <= ?");
            args.add(siteIdMax);
        }
        if (assetTag != null && !assetTag.isBlank()) {
            where.add("LOWER(asset_tag) LIKE ?");
            args.add("%" + assetTag.trim().toLowerCase() + "%");
        }
        if (category != null && !category.isBlank()) {
            where.add("LOWER(category) LIKE ?");
            args.add("%" + category.trim().toLowerCase() + "%");
        }
        if (manufacturer != null && !manufacturer.isBlank()) {
            where.add("LOWER(manufacturer) LIKE ?");
            args.add("%" + manufacturer.trim().toLowerCase() + "%");
        }
        if (model != null && !model.isBlank()) {
            where.add("LOWER(model) LIKE ?");
            args.add("%" + model.trim().toLowerCase() + "%");
        }
        if (serialNumber != null && !serialNumber.isBlank()) {
            where.add("LOWER(serial_number) LIKE ?");
            args.add("%" + serialNumber.trim().toLowerCase() + "%");
        }
        if (installedOnFrom != null) {
            where.add("installed_on >= ?");
            args.add(java.sql.Date.valueOf(installedOnFrom));
        }
        if (installedOnTo != null) {
            where.add("installed_on <= ?");
            args.add(java.sql.Date.valueOf(installedOnTo));
        }
        if (status != null && !status.isBlank()) {
            where.add("LOWER(status) LIKE ?");
            args.add("%" + status.trim().toLowerCase() + "%");
        }
        if (description != null && !description.isBlank()) {
            where.add("LOWER(description) LIKE ?");
            args.add("%" + description.trim().toLowerCase() + "%");
        }
        if (locationInSite != null && !locationInSite.isBlank()) {
            where.add("LOWER(location_in_site) LIKE ?");
            args.add("%" + locationInSite.trim().toLowerCase() + "%");
        }
        if (warrantyUntilFrom != null) {
            where.add("warranty_until >= ?");
            args.add(java.sql.Date.valueOf(warrantyUntilFrom));
        }
        if (warrantyUntilTo != null) {
            where.add("warranty_until <= ?");
            args.add(java.sql.Date.valueOf(warrantyUntilTo));
        }
        if (lastServicedOnFrom != null) {
            where.add("last_serviced_on >= ?");
            args.add(java.sql.Date.valueOf(lastServicedOnFrom));
        }
        if (lastServicedOnTo != null) {
            where.add("last_serviced_on <= ?");
            args.add(java.sql.Date.valueOf(lastServicedOnTo));
        }
        if (nextServiceDueFrom != null) {
            where.add("next_service_due >= ?");
            args.add(java.sql.Date.valueOf(nextServiceDueFrom));
        }
        if (nextServiceDueTo != null) {
            where.add("next_service_due <= ?");
            args.add(java.sql.Date.valueOf(nextServiceDueTo));
        }
        if (serviceIntervalDaysMin != null) {
            where.add("service_interval_days >= ?");
            args.add(serviceIntervalDaysMin);
        }
        if (serviceIntervalDaysMax != null) {
            where.add("service_interval_days <= ?");
            args.add(serviceIntervalDaysMax);
        }
        if (replacementCostMin != null) {
            where.add("replacement_cost >= ?");
            args.add(replacementCostMin);
        }
        if (replacementCostMax != null) {
            where.add("replacement_cost <= ?");
            args.add(replacementCostMax);
        }
        if (criticality != null && !criticality.isBlank()) {
            where.add("LOWER(criticality) LIKE ?");
            args.add("%" + criticality.trim().toLowerCase() + "%");
        }
        if (barcode != null && !barcode.isBlank()) {
            where.add("LOWER(barcode) LIKE ?");
            args.add("%" + barcode.trim().toLowerCase() + "%");
        }
        if (parentAssetIdMin != null) {
            where.add("parent_asset_id >= ?");
            args.add(parentAssetIdMin);
        }
        if (parentAssetIdMax != null) {
            where.add("parent_asset_id <= ?");
            args.add(parentAssetIdMax);
        }
        if (refrigerantType != null && !refrigerantType.isBlank()) {
            where.add("LOWER(refrigerant_type) LIKE ?");
            args.add("%" + refrigerantType.trim().toLowerCase() + "%");
        }
        if (capacity != null && !capacity.isBlank()) {
            where.add("LOWER(capacity) LIKE ?");
            args.add("%" + capacity.trim().toLowerCase() + "%");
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
