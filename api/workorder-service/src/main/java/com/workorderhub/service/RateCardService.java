package com.workorderhub.service;

import com.workorderhub.domain.RateCard;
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
 * Reads and writes RateCard rows in rate_cards with plain SQL.
 */
@Service
public class RateCardService {

    private static final Logger LOG = LoggerFactory.getLogger(RateCardService.class);
    private static final String SELECT_ALL = "SELECT id, region, category, hourly_rate, callout_fee, valid_from, valid_to, weekend_multiplier, night_multiplier, minimum_charge_minutes, travel_rate, currency, approved_by, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM rate_cards";

    private final JdbcTemplate jdbc;

    public RateCardService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<RateCard> ROW = (RateCardService::mapRow);

    static RateCard mapRow(ResultSet rs, int rowNum) throws SQLException {
        RateCard e = new RateCard();
        e.setId(rs.getLong("id"));
        e.setRegion(rs.getString("region"));
        e.setCategory(rs.getString("category"));
        e.setHourlyRate(rs.getBigDecimal("hourly_rate"));
        e.setCalloutFee(rs.getBigDecimal("callout_fee"));
        java.sql.Date validFromValue = rs.getDate("valid_from");
        e.setValidFrom(validFromValue == null ? null : validFromValue.toLocalDate());
        java.sql.Date validToValue = rs.getDate("valid_to");
        e.setValidTo(validToValue == null ? null : validToValue.toLocalDate());
        e.setWeekendMultiplier(rs.getBigDecimal("weekend_multiplier"));
        e.setNightMultiplier(rs.getBigDecimal("night_multiplier"));
        long minimumChargeMinutesValue = rs.getLong("minimum_charge_minutes");
        e.setMinimumChargeMinutes(rs.wasNull() ? null : minimumChargeMinutesValue);
        e.setTravelRate(rs.getBigDecimal("travel_rate"));
        e.setCurrency(rs.getString("currency"));
        e.setApprovedBy(rs.getString("approved_by"));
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

    public List<RateCard> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<RateCard> findById(Long id) {
        List<RateCard> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public RateCard getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("RateCard " + id + " not found"));
    }

    public List<RateCard> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(region) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public RateCard create(RateCard e) {
        jdbc.update("INSERT INTO rate_cards (region, category, hourly_rate, callout_fee, valid_from, valid_to, weekend_multiplier, night_multiplier, minimum_charge_minutes, travel_rate, currency, approved_by, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getRegion(), e.getCategory(), e.getHourlyRate(), e.getCalloutFee(), e.getValidFrom(), e.getValidTo(), e.getWeekendMultiplier(), e.getNightMultiplier(), e.getMinimumChargeMinutes(), e.getTravelRate(), e.getCurrency(), e.getApprovedBy(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM rate_cards", Long.class);
        e.setId(id);
        LOG.info("Created RateCard {}", id);
        return e;
    }

    @Transactional
    public RateCard update(Long id, RateCard e) {
        getById(id);
        jdbc.update("UPDATE rate_cards SET region = ?, category = ?, hourly_rate = ?, callout_fee = ?, valid_from = ?, valid_to = ?, weekend_multiplier = ?, night_multiplier = ?, minimum_charge_minutes = ?, travel_rate = ?, currency = ?, approved_by = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getRegion(), e.getCategory(), e.getHourlyRate(), e.getCalloutFee(), e.getValidFrom(), e.getValidTo(), e.getWeekendMultiplier(), e.getNightMultiplier(), e.getMinimumChargeMinutes(), e.getTravelRate(), e.getCurrency(), e.getApprovedBy(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM rate_cards", Integer.class);
        return n == null ? 0 : n;
    }
}
