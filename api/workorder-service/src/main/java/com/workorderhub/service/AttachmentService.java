package com.workorderhub.service;

import com.workorderhub.domain.Attachment;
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
 * Reads and writes Attachment rows in attachments with plain SQL.
 */
@Service
public class AttachmentService {

    private static final Logger LOG = LoggerFactory.getLogger(AttachmentService.class);
    private static final String SELECT_ALL = "SELECT id, work_order_id, file_name, content_type, size_bytes, storage_key, uploaded_by, uploaded_at, checksum, scan_status, description, deleted_at, thumbnail_key, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code FROM attachments";

    private final JdbcTemplate jdbc;

    public AttachmentService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Attachment> ROW = (AttachmentService::mapRow);

    static Attachment mapRow(ResultSet rs, int rowNum) throws SQLException {
        Attachment e = new Attachment();
        e.setId(rs.getLong("id"));
        long workOrderIdValue = rs.getLong("work_order_id");
        e.setWorkOrderId(rs.wasNull() ? null : workOrderIdValue);
        e.setFileName(rs.getString("file_name"));
        e.setContentType(rs.getString("content_type"));
        e.setSizeBytes(rs.getLong("size_bytes"));
        e.setStorageKey(rs.getString("storage_key"));
        e.setUploadedBy(rs.getString("uploaded_by"));
        java.sql.Timestamp uploadedAtValue = rs.getTimestamp("uploaded_at");
        e.setUploadedAt(uploadedAtValue == null ? null : uploadedAtValue.toLocalDateTime());
        e.setChecksum(rs.getString("checksum"));
        e.setScanStatus(rs.getString("scan_status"));
        e.setDescription(rs.getString("description"));
        java.sql.Timestamp deletedAtValue = rs.getTimestamp("deleted_at");
        e.setDeletedAt(deletedAtValue == null ? null : deletedAtValue.toLocalDateTime());
        e.setThumbnailKey(rs.getString("thumbnail_key"));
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

    public List<Attachment> findAll() {
        return jdbc.query(SELECT_ALL + " ORDER BY id", ROW);
    }

    public Optional<Attachment> findById(Long id) {
        List<Attachment> rows = jdbc.query(SELECT_ALL + " WHERE id = ?", ROW, id);
        return rows.stream().findFirst();
    }

    public Attachment getById(Long id) {
        return findById(id).orElseThrow(() -> new NotFoundException("Attachment " + id + " not found"));
    }

    public List<Attachment> search(String text, int limit) {
        String like = "%" + (text == null ? "" : text.trim().toLowerCase()) + "%";
        return jdbc.query(SELECT_ALL + " WHERE LOWER(file_name) LIKE ? ORDER BY id LIMIT ?", ROW, like, limit);
    }

    @Transactional
    public Attachment create(Attachment e) {
        jdbc.update("INSERT INTO attachments (work_order_id, file_name, content_type, size_bytes, storage_key, uploaded_by, uploaded_at, checksum, scan_status, description, deleted_at, thumbnail_key, created_by, updated_by, last_modified_at, version_no, source_system, external_ref, tenant_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", e.getWorkOrderId(), e.getFileName(), e.getContentType(), e.getSizeBytes(), e.getStorageKey(), e.getUploadedBy(), e.getUploadedAt(), e.getChecksum(), e.getScanStatus(), e.getDescription(), e.getDeletedAt(), e.getThumbnailKey(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode());
        Long id = jdbc.queryForObject("SELECT MAX(id) FROM attachments", Long.class);
        e.setId(id);
        LOG.info("Created Attachment {}", id);
        return e;
    }

    @Transactional
    public Attachment update(Long id, Attachment e) {
        getById(id);
        jdbc.update("UPDATE attachments SET work_order_id = ?, file_name = ?, content_type = ?, size_bytes = ?, storage_key = ?, uploaded_by = ?, uploaded_at = ?, checksum = ?, scan_status = ?, description = ?, deleted_at = ?, thumbnail_key = ?, created_by = ?, updated_by = ?, last_modified_at = ?, version_no = ?, source_system = ?, external_ref = ?, tenant_code = ? WHERE id = ?", e.getWorkOrderId(), e.getFileName(), e.getContentType(), e.getSizeBytes(), e.getStorageKey(), e.getUploadedBy(), e.getUploadedAt(), e.getChecksum(), e.getScanStatus(), e.getDescription(), e.getDeletedAt(), e.getThumbnailKey(), e.getCreatedBy(), e.getUpdatedBy(), e.getLastModifiedAt(), e.getVersionNo(), e.getSourceSystem(), e.getExternalRef(), e.getTenantCode(), id);
        e.setId(id);
        return e;
    }

    public int count() {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM attachments", Integer.class);
        return n == null ? 0 : n;
    }
}
