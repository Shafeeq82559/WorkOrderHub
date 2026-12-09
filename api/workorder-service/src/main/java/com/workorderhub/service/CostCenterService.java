package com.workorderhub.service;

import com.workorderhub.domain.CostCenter;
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
 * Reads and writes CostCenter rows in cost_centers with plain SQL.
 */
@Service
public class CostCenterService {

    private static final Logger LOG = LoggerFactory.getLogger(CostCenterService.class);
    private static final String SELECT_ALL = "SELECT id, code, name, owner_email, budget, department, finance_contact, budget_year, spent_to_date, parent_code, ledger_code, status, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM cost_centers";

    private final JdbcTemplate jdbc;

    public CostCenterService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<CostCenter> ROW = (CostCenterService::mapRow);

    static CostCenter mapRow(ResultSet rs, int rowNum) throws SQLException {
        CostCenter e = new CostCenter();
        e.setId(rs.getLong("id"));
        e.setCode(rs.getString("code"));
        e.setName(rs.getString("name"));
        e.setOwnerEmail(rs.getString("owner_email"));
        e.setBudget(rs.getBigDecimal("budget"));
        e.setDepartment(rs.getString("department"));
        e.setFinanceContact(rs.getString("finance_contact"));
        long budgetYearValue = rs.getLong("budget_year");
        e.setBudgetYear(rs.wasNull() ? null : budgetYearValue);
        e.setSpentToDate(rs.getBigDecimal("spent_to_date"));
        e.setParentCode(rs.getString("parent_code"));
        e.setLedgerCode(rs.getString("ledger_code"));
        e.setStatus(rs.getString("status"));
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

    public List<CostCenter> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<CostCenter> findById(Long id) {
        List<CostCenter> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public CostCenter getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("CostCenter " + id + " not found"));
    }

    public List<CostCenter> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(code) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public CostCenter create(CostCenter e) {
        jdbc.update("INSERT INTO cost_centers (code, name, owner_email, budget, department, finance_contact, budget_year, spent_to_date, parent_code, ledger_code, status, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getCode(), e.getName(), e.getOwnerEmail(), e.getBudget(), e.getDepartment(), e.getFinanceContact(), e.getBudgetYear(), e.getSpentToDate(), e.getParentCode(), e.getLedgerCode(), e.getStatus(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM cost_centers", Long.class);
        e.setId(id);
        LOG.info("Created CostCenter {}", id);
        return e;
    }

    @Transactional
    public CostCenter update(Long id, CostCenter e) {
        getById(id);
        jdbc.update("UPDATE cost_centers SET code = ?, name = ?, owner_email = ?, budget = ?, department = ?, finance_contact = ?, budget_year = ?, spent_to_date = ?, parent_code = ?, ledger_code = ?, status = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getCode(), e.getName(), e.getOwnerEmail(), e.getBudget(), e.getDepartment(), e.getFinanceContact(), e.getBudgetYear(), e.getSpentToDate(), e.getParentCode(), e.getLedgerCode(), e.getStatus(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM cost_centers", Integer.class);
        return n == null ? 0 : n;
    }

    public java.util.Optional<com.workorderhub.domain.CostCenter> findByCode(String code) {
        return jdbc.query(SELECT_ALL + " WHERE code = ?", ROW, code).stream().findFirst();
    }
}
