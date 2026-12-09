package com.workorderhub.service;

import com.workorderhub.domain.Holiday;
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
 * Reads and writes Holiday rows in holidays with plain SQL.
 */
@Service
public class HolidayService {

    private static final Logger LOG = LoggerFactory.getLogger(HolidayService.class);
    private static final String SELECT_ALL = "SELECT id, region, holiday_date, name, half_day, source, observed_date, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM holidays";

    private final JdbcTemplate jdbc;

    public HolidayService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Holiday> ROW = (HolidayService::mapRow);

    static Holiday mapRow(ResultSet rs, int rowNum) throws SQLException {
        Holiday e = new Holiday();
        e.setId(rs.getLong("id"));
        e.setRegion(rs.getString("region"));
        java.sql.Date holidayDateValue = rs.getDate("holiday_date");
        e.setHolidayDate(holidayDateValue == null ? null : holidayDateValue.toLocalDate());
        e.setName(rs.getString("name"));
        e.setHalfDay(rs.getString("half_day"));
        e.setSource(rs.getString("source"));
        java.sql.Date observedDateValue = rs.getDate("observed_date");
        e.setObservedDate(observedDateValue == null ? null : observedDateValue.toLocalDate());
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

    public List<Holiday> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<Holiday> findById(Long id) {
        List<Holiday> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public Holiday getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("Holiday " + id + " not found"));
    }

    public List<Holiday> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(region) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public Holiday create(Holiday e) {
        jdbc.update("INSERT INTO holidays (region, holiday_date, name, half_day, source, observed_date, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getRegion(), e.getHolidayDate(), e.getName(), e.getHalfDay(), e.getSource(), e.getObservedDate(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM holidays", Long.class);
        e.setId(id);
        LOG.info("Created Holiday {}", id);
        return e;
    }

    @Transactional
    public Holiday update(Long id, Holiday e) {
        getById(id);
        jdbc.update("UPDATE holidays SET region = ?, holiday_date = ?, name = ?, half_day = ?, source = ?, observed_date = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getRegion(), e.getHolidayDate(), e.getName(), e.getHalfDay(), e.getSource(), e.getObservedDate(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM holidays", Integer.class);
        return n == null ? 0 : n;
    }

    public java.util.Set<java.time.LocalDate> datesFor(String region) {
        java.util.Set<java.time.LocalDate> out = new java.util.HashSet<>();
        if (region == null) {
            return out;
        }
        for (java.sql.Date d : jdbc.queryForList(
                "SELECT holiday_date FROM holidays WHERE region = ? OR region = 'ALL'", java.sql.Date.class, region)) {
            out.add(d.toLocalDate());
        }
        return out;
    }
}
