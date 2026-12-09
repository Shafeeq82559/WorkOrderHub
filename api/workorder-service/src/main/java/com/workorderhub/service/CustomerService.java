package com.workorderhub.service;

import com.workorderhub.domain.Customer;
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
 * Reads and writes Customer rows in customers with plain SQL.
 */
@Service
public class CustomerService {

    private static final Logger LOG = LoggerFactory.getLogger(CustomerService.class);
    private static final String SELECT_ALL = "SELECT id, name, account_code, region, active, created_at, legal_name, vat_number, billing_email, billing_address, payment_terms_days, credit_limit, account_manager, sector, contract_start, contract_end, sla_tier, purchase_order_required, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM customers";

    private final JdbcTemplate jdbc;

    public CustomerService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Customer> ROW = (CustomerService::mapRow);

    static Customer mapRow(ResultSet rs, int rowNum) throws SQLException {
        Customer e = new Customer();
        e.setId(rs.getLong("id"));
        e.setName(rs.getString("name"));
        e.setAccountCode(rs.getString("account_code"));
        e.setRegion(rs.getString("region"));
        e.setActive(rs.getBoolean("active"));
        java.sql.Timestamp createdAtValue = rs.getTimestamp("created_at");
        e.setCreatedAt(createdAtValue == null ? null : createdAtValue.toLocalDateTime());
        e.setLegalName(rs.getString("legal_name"));
        e.setVatNumber(rs.getString("vat_number"));
        e.setBillingEmail(rs.getString("billing_email"));
        e.setBillingAddress(rs.getString("billing_address"));
        long paymentTermsDaysValue = rs.getLong("payment_terms_days");
        e.setPaymentTermsDays(rs.wasNull() ? null : paymentTermsDaysValue);
        e.setCreditLimit(rs.getBigDecimal("credit_limit"));
        e.setAccountManager(rs.getString("account_manager"));
        e.setSector(rs.getString("sector"));
        java.sql.Date contractStartValue = rs.getDate("contract_start");
        e.setContractStart(contractStartValue == null ? null : contractStartValue.toLocalDate());
        java.sql.Date contractEndValue = rs.getDate("contract_end");
        e.setContractEnd(contractEndValue == null ? null : contractEndValue.toLocalDate());
        e.setSlaTier(rs.getString("sla_tier"));
        e.setPurchaseOrderRequired(rs.getString("purchase_order_required"));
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

    public List<Customer> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<Customer> findById(Long id) {
        List<Customer> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public Customer getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("Customer " + id + " not found"));
    }

    public List<Customer> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(name) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public Customer create(Customer e) {
        jdbc.update("INSERT INTO customers (name, account_code, region, active, created_at, legal_name, vat_number, billing_email, billing_address, payment_terms_days, credit_limit, account_manager, sector, contract_start, contract_end, sla_tier, purchase_order_required, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getName(), e.getAccountCode(), e.getRegion(), e.isActive(), e.getCreatedAt(), e.getLegalName(), e.getVatNumber(), e.getBillingEmail(), e.getBillingAddress(), e.getPaymentTermsDays(), e.getCreditLimit(), e.getAccountManager(), e.getSector(), e.getContractStart(), e.getContractEnd(), e.getSlaTier(), e.getPurchaseOrderRequired(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM customers", Long.class);
        e.setId(id);
        LOG.info("Created Customer {}", id);
        return e;
    }

    @Transactional
    public Customer update(Long id, Customer e) {
        getById(id);
        jdbc.update("UPDATE customers SET name = ?, account_code = ?, region = ?, active = ?, created_at = ?, legal_name = ?, vat_number = ?, billing_email = ?, billing_address = ?, payment_terms_days = ?, credit_limit = ?, account_manager = ?, sector = ?, contract_start = ?, contract_end = ?, sla_tier = ?, purchase_order_required = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getName(), e.getAccountCode(), e.getRegion(), e.isActive(), e.getCreatedAt(), e.getLegalName(), e.getVatNumber(), e.getBillingEmail(), e.getBillingAddress(), e.getPaymentTermsDays(), e.getCreditLimit(), e.getAccountManager(), e.getSector(), e.getContractStart(), e.getContractEnd(), e.getSlaTier(), e.getPurchaseOrderRequired(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM customers", Integer.class);
        return n == null ? 0 : n;
    }
}
