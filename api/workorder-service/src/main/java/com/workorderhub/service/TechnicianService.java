package com.workorderhub.service;

import com.workorderhub.domain.Technician;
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
 * Reads and writes Technician rows in technicians with plain SQL.
 */
@Service
public class TechnicianService {

    private static final Logger LOG = LoggerFactory.getLogger(TechnicianService.class);
    private static final String SELECT_ALL = "SELECT id, full_name, email, crew_id, hourly_rate, home_region, active, phone, mobile, employee_number, start_date, van_registration, driving_licence_checked, supervisor_email, contract_type, payroll_ref, emergency_contact, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM technicians";

    private final JdbcTemplate jdbc;

    public TechnicianService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Technician> ROW = (TechnicianService::mapRow);

    static Technician mapRow(ResultSet rs, int rowNum) throws SQLException {
        Technician e = new Technician();
        e.setId(rs.getLong("id"));
        e.setFullName(rs.getString("full_name"));
        e.setEmail(rs.getString("email"));
        long crewIdValue = rs.getLong("crew_id");
        e.setCrewId(rs.wasNull() ? null : crewIdValue);
        e.setHourlyRate(rs.getBigDecimal("hourly_rate"));
        e.setHomeRegion(rs.getString("home_region"));
        e.setActive(rs.getBoolean("active"));
        e.setPhone(rs.getString("phone"));
        e.setMobile(rs.getString("mobile"));
        e.setEmployeeNumber(rs.getString("employee_number"));
        java.sql.Date startDateValue = rs.getDate("start_date");
        e.setStartDate(startDateValue == null ? null : startDateValue.toLocalDate());
        e.setVanRegistration(rs.getString("van_registration"));
        java.sql.Date drivingLicenceCheckedValue = rs.getDate("driving_licence_checked");
        e.setDrivingLicenceChecked(drivingLicenceCheckedValue == null ? null : drivingLicenceCheckedValue.toLocalDate());
        e.setSupervisorEmail(rs.getString("supervisor_email"));
        e.setContractType(rs.getString("contract_type"));
        e.setPayrollRef(rs.getString("payroll_ref"));
        e.setEmergencyContact(rs.getString("emergency_contact"));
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

    public List<Technician> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<Technician> findById(Long id) {
        List<Technician> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public Technician getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("Technician " + id + " not found"));
    }

    public List<Technician> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(full_name) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public Technician create(Technician e) {
        jdbc.update("INSERT INTO technicians (full_name, email, crew_id, hourly_rate, home_region, active, phone, mobile, employee_number, start_date, van_registration, driving_licence_checked, supervisor_email, contract_type, payroll_ref, emergency_contact, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getFullName(), e.getEmail(), e.getCrewId(), e.getHourlyRate(), e.getHomeRegion(), e.isActive(), e.getPhone(), e.getMobile(), e.getEmployeeNumber(), e.getStartDate(), e.getVanRegistration(), e.getDrivingLicenceChecked(), e.getSupervisorEmail(), e.getContractType(), e.getPayrollRef(), e.getEmergencyContact(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM technicians", Long.class);
        e.setId(id);
        LOG.info("Created Technician {}", id);
        return e;
    }

    @Transactional
    public Technician update(Long id, Technician e) {
        getById(id);
        jdbc.update("UPDATE technicians SET full_name = ?, email = ?, crew_id = ?, hourly_rate = ?, home_region = ?, active = ?, phone = ?, mobile = ?, employee_number = ?, start_date = ?, van_registration = ?, driving_licence_checked = ?, supervisor_email = ?, contract_type = ?, payroll_ref = ?, emergency_contact = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getFullName(), e.getEmail(), e.getCrewId(), e.getHourlyRate(), e.getHomeRegion(), e.isActive(), e.getPhone(), e.getMobile(), e.getEmployeeNumber(), e.getStartDate(), e.getVanRegistration(), e.getDrivingLicenceChecked(), e.getSupervisorEmail(), e.getContractType(), e.getPayrollRef(), e.getEmergencyContact(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM technicians", Integer.class);
        return n == null ? 0 : n;
    }

    public List<Technician> activeInRegion(String region) {
        return jdbc.query(SELECT_ALL + " WHERE active = TRUE AND home_region = ? ORDER BY full_name", ROW, region);
    }
}
