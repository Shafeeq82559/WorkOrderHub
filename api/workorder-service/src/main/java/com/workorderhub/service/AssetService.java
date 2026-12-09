package com.workorderhub.service;

import com.workorderhub.domain.Asset;
import com.workorderhub.exception.NotFoundException;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.List;
import java.util.Optional;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Reads and writes Asset rows in assets with plain SQL.
 */
@Service
public class AssetService {

    private static final Logger LOG = LoggerFactory.getLogger(AssetService.class);
    private static final String SELECT_ALL = "SELECT id, site_id, asset_tag, category, manufacturer, model, serial_number, installed_on, status, description, location_in_site, warranty_until, last_serviced_on, next_service_due, service_interval_days, replacement_cost, criticality, barcode, parent_asset_id, refrigerant_type, capacity, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM assets";

    private final JdbcTemplate jdbc;

    public AssetService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Asset> ROW = (AssetService::mapRow);

    static Asset mapRow(ResultSet rs, int rowNum) throws SQLException {
        Asset e = new Asset();
        e.setId(rs.getLong("id"));
        long siteIdValue = rs.getLong("site_id");
        e.setSiteId(rs.wasNull() ? null : siteIdValue);
        e.setAssetTag(rs.getString("asset_tag"));
        e.setCategory(rs.getString("category"));
        e.setManufacturer(rs.getString("manufacturer"));
        e.setModel(rs.getString("model"));
        e.setSerialNumber(rs.getString("serial_number"));
        java.sql.Date installedOnValue = rs.getDate("installed_on");
        e.setInstalledOn(installedOnValue == null ? null : installedOnValue.toLocalDate());
        e.setStatus(rs.getString("status"));
        e.setDescription(rs.getString("description"));
        e.setLocationInSite(rs.getString("location_in_site"));
        java.sql.Date warrantyUntilValue = rs.getDate("warranty_until");
        e.setWarrantyUntil(warrantyUntilValue == null ? null : warrantyUntilValue.toLocalDate());
        java.sql.Date lastServicedOnValue = rs.getDate("last_serviced_on");
        e.setLastServicedOn(lastServicedOnValue == null ? null : lastServicedOnValue.toLocalDate());
        java.sql.Date nextServiceDueValue = rs.getDate("next_service_due");
        e.setNextServiceDue(nextServiceDueValue == null ? null : nextServiceDueValue.toLocalDate());
        long serviceIntervalDaysValue = rs.getLong("service_interval_days");
        e.setServiceIntervalDays(rs.wasNull() ? null : serviceIntervalDaysValue);
        e.setReplacementCost(rs.getBigDecimal("replacement_cost"));
        e.setCriticality(rs.getString("criticality"));
        e.setBarcode(rs.getString("barcode"));
        long parentAssetIdValue = rs.getLong("parent_asset_id");
        e.setParentAssetId(rs.wasNull() ? null : parentAssetIdValue);
        e.setRefrigerantType(rs.getString("refrigerant_type"));
        e.setCapacity(rs.getString("capacity"));
        e.setCreatedBy(rs.getString("created_by"));
        e.setUpdatedBy(rs.getString("updated_by"));
        java.sql.Timestamp lastModifiedAtValue = rs.getTimestamp("last_modified_at");
        e.setLastModifiedAt(lastModifiedAtValue == null ? null : lastModifiedAtValue.toLocalDateTime());
        long versionNoValue = rs.getLong("version_no");
        e.setVersionNo(rs.wasNull() ? null : versionNoValue);
        e.setSourceSystem(rs.getString("source_system"));
        e.setExternalRef(rs.getString("external_ref"));
        e.setTenantCode(rs.getString("tenant_code"));
        return e;
    }

    public List<Asset> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<Asset> findById(Long id) {
        List<Asset> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public Asset getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("Asset " + id + " not found"));
    }

    public List<Asset> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(asset_tag) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public Asset create(Asset e) {
        jdbc.update("INSERT INTO assets (site_id, asset_tag, category, manufacturer, model, serial_number, installed_on, status, description, location_in_site, warranty_until, last_serviced_on, next_service_due, service_interval_days, replacement_cost, criticality, barcode, parent_asset_id, refrigerant_type, capacity, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getSiteId(), e.getAssetTag(), e.getCategory(), e.getManufacturer(), e.getModel(), e.getSerialNumber(), e.getInstalledOn(), e.getStatus(), e.getDescription(), e.getLocationInSite(), e.getWarrantyUntil(), e.getLastServicedOn(), e.getNextServiceDue(), e.getServiceIntervalDays(), e.getReplacementCost(), e.getCriticality(), e.getBarcode(), e.getParentAssetId(), e.getRefrigerantType(), e.getCapacity(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM assets", Long.class);
        e.setId(id);
        LOG.info("Created Asset {}", id);
        return e;
    }

    @Transactional
    public Asset update(Long id, Asset e) {
        getById(id);
        jdbc.update("UPDATE assets SET site_id = ?, asset_tag = ?, category = ?, manufacturer = ?, model = ?, serial_number = ?, installed_on = ?, status = ?, description = ?, location_in_site = ?, warranty_until = ?, last_serviced_on = ?, next_service_due = ?, service_interval_days = ?, replacement_cost = ?, criticality = ?, barcode = ?, parent_asset_id = ?, refrigerant_type = ?, capacity = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getSiteId(), e.getAssetTag(), e.getCategory(), e.getManufacturer(), e.getModel(), e.getSerialNumber(), e.getInstalledOn(), e.getStatus(), e.getDescription(), e.getLocationInSite(), e.getWarrantyUntil(), e.getLastServicedOn(), e.getNextServiceDue(), e.getServiceIntervalDays(), e.getReplacementCost(), e.getCriticality(), e.getBarcode(), e.getParentAssetId(), e.getRefrigerantType(), e.getCapacity(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM assets", Integer.class);
        return n == null ? 0 : n;
    }
}
