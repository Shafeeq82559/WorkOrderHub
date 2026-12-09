package com.workorderhub.service;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Service;

/**
 * Read-only queries behind the work order lists. Returns flat rows (maps) shaped for the UI tables.
 */
@Service
public class WorkOrderQueryService {

    static final int DEFAULT_LIMIT = 500;

    private static final String LIST_SQL = "SELECT w.id, w.order_number, w.status, w.priority, w.category, "
            + "w.description, w.estimated_cost, w.currency, w.created_at, w.due_by, w.requester_email, "
            + "w.cost_center_code, s.name AS site_name, s.city AS site_city, a.asset_tag, a.category AS asset_category, "
            + "t.full_name AS technician_name "
            + "FROM work_orders w "
            + "JOIN sites s ON s.id = w.site_id "
            + "LEFT JOIN assets a ON a.id = w.asset_id "
            + "LEFT JOIN technicians t ON t.id = w.assigned_technician_id ";

    private final JdbcTemplate jdbc;

    public WorkOrderQueryService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final RowMapper<Map<String, Object>> LIST_ROW = WorkOrderQueryService::listRow;

    static Map<String, Object> listRow(ResultSet rs, int n) throws SQLException {
        Map<String, Object> row = new LinkedHashMap<>();
        row.put("id", rs.getLong("id"));
        row.put("orderNumber", rs.getString("order_number"));
        row.put("status", rs.getString("status"));
        row.put("priority", rs.getString("priority"));
        row.put("category", rs.getString("category"));
        row.put("description", rs.getString("description"));
        BigDecimal cost = rs.getBigDecimal("estimated_cost");
        row.put("estimatedCost", cost);
        row.put("currency", rs.getString("currency"));
        Timestamp created = rs.getTimestamp("created_at");
        row.put("createdAt", created == null ? null : created.toLocalDateTime().toString());
        Timestamp due = rs.getTimestamp("due_by");
        row.put("dueBy", due == null ? null : due.toLocalDateTime().toString());
        row.put("requesterEmail", rs.getString("requester_email"));
        row.put("costCenterCode", rs.getString("cost_center_code"));
        row.put("siteName", rs.getString("site_name"));
        row.put("siteCity", rs.getString("site_city"));
        row.put("assetTag", rs.getString("asset_tag"));
        row.put("assetCategory", rs.getString("asset_category"));
        row.put("technicianName", rs.getString("technician_name"));
        return row;
    }

    /** The requester's own work orders, newest first. Feeds the "My work orders" screen. */
    public List<Map<String, Object>> listForRequester(String requesterEmail, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.requester_email = ? ORDER BY w.created_at DESC LIMIT ?",
                LIST_ROW, requesterEmail, clamp(limit));
    }

    /** Every work order in a date range, for the admin console. */
    public List<Map<String, Object>> listAll(LocalDate from, LocalDate to, String status, int limit) {
        StringBuilder sql = new StringBuilder(LIST_SQL).append("WHERE w.created_at >= ? AND w.created_at < ? ");
        List<Object> args = new ArrayList<>();
        args.add(Timestamp.valueOf(from.atStartOfDay()));
        args.add(Timestamp.valueOf(to.plusDays(1).atStartOfDay()));
        if (status != null && !status.isBlank()) {
            sql.append("AND w.status = ? ");
            args.add(status);
        }
        sql.append("ORDER BY w.created_at DESC LIMIT ?");
        args.add(clamp(limit));
        return jdbc.query(sql.toString(), LIST_ROW, args.toArray());
    }

    /** Work orders for one site, used by the site drill-down and the open-work check. */
    public List<Map<String, Object>> listForSite(Long siteId, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.site_id = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, siteId,
                clamp(limit));
    }

    public Map<String, Object> detail(Long id) {
        List<Map<String, Object>> rows = jdbc.query(LIST_SQL + "WHERE w.id = ?", LIST_ROW, id);
        return rows.isEmpty() ? null : rows.get(0);
    }

    public Map<String, Long> countsByStatus(String requesterEmail) {
        Map<String, Long> out = new LinkedHashMap<>();
        jdbc.query("SELECT status, COUNT(*) AS n FROM work_orders WHERE requester_email = ? GROUP BY status",
                rs -> {
                    out.put(rs.getString("status"), rs.getLong("n"));
                }, requesterEmail);
        return out;
    }

    public List<Map<String, Object>> technicianWorkload(LocalDate day) {
        return jdbc.queryForList("SELECT t.full_name, COUNT(w.id) AS open_jobs FROM technicians t "
                + "LEFT JOIN work_orders w ON w.assigned_technician_id = t.id AND w.status = 'IN_PROGRESS' "
                + "WHERE t.active = TRUE GROUP BY t.full_name ORDER BY open_jobs DESC");
    }

    static int clamp(int limit) {
        if (limit <= 0) {
            return DEFAULT_LIMIT;
        }
        return Math.min(limit, 2000);
    }

    // ---- operational lists used by the admin console, scheduling and exports (same row shape as LIST_ROW)

    /** Work orders filtered by status. */
    public List<Map<String, Object>> listByStatus(String status, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.status = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, status, clamp(limit));
    }

    public int countByStatus(String status) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.status = ?",
                Integer.class, status);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by priority. */
    public List<Map<String, Object>> listByPriority(String priority, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.priority = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, priority, clamp(limit));
    }

    public int countByPriority(String priority) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.priority = ?",
                Integer.class, priority);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by category. */
    public List<Map<String, Object>> listByCategory(String category, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.category = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, category, clamp(limit));
    }

    public int countByCategory(String category) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.category = ?",
                Integer.class, category);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by cost center. */
    public List<Map<String, Object>> listByCostCenter(String costCenterCode, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.cost_center_code = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, costCenterCode, clamp(limit));
    }

    public int countByCostCenter(String costCenterCode) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.cost_center_code = ?",
                Integer.class, costCenterCode);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by assigned technician. */
    public List<Map<String, Object>> listForTechnician(Long technicianId, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.assigned_technician_id = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, technicianId, clamp(limit));
    }

    public int countForTechnician(Long technicianId) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.assigned_technician_id = ?",
                Integer.class, technicianId);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by asset. */
    public List<Map<String, Object>> listForAsset(Long assetId, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.asset_id = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, assetId, clamp(limit));
    }

    public int countForAsset(Long assetId) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.asset_id = ?",
                Integer.class, assetId);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by response time already passed. */
    public List<Map<String, Object>> listOverdue(Timestamp asOf, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.due_by < ? AND w.status IN ('SUBMITTED', 'APPROVED') ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, asOf, clamp(limit));
    }

    public int countOverdue(Timestamp asOf) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.due_by < ? AND w.status IN ('SUBMITTED', 'APPROVED')",
                Integer.class, asOf);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by raised since a time. */
    public List<Map<String, Object>> listRaisedSince(Timestamp since, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.created_at >= ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, since, clamp(limit));
    }

    public int countRaisedSince(Timestamp since) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.created_at >= ?",
                Integer.class, since);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by site city. */
    public List<Map<String, Object>> listForCity(String city, int limit) {
        return jdbc.query(LIST_SQL + "WHERE LOWER(s.city) = LOWER(?) ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, city, clamp(limit));
    }

    public int countForCity(String city) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE LOWER(s.city) = LOWER(?)",
                Integer.class, city);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by no technician yet (by status). */
    public List<Map<String, Object>> listUnassigned(String status, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.assigned_technician_id IS NULL AND w.status = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, status, clamp(limit));
    }

    public int countUnassigned(String status) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.assigned_technician_id IS NULL AND w.status = ?",
                Integer.class, status);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by follow-up jobs of a parent work order. */
    public List<Map<String, Object>> listChildren(Long parentId, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.parent_work_order_id = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, parentId, clamp(limit));
    }

    public int countChildren(Long parentId) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.parent_work_order_id = ?",
                Integer.class, parentId);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by a purchase order number. */
    public List<Map<String, Object>> listWithPurchaseOrder(String purchaseOrderNumber, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.purchase_order_number = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, purchaseOrderNumber, clamp(limit));
    }

    public int countWithPurchaseOrder(String purchaseOrderNumber) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.purchase_order_number = ?",
                Integer.class, purchaseOrderNumber);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by SLA breach flag. */
    public List<Map<String, Object>> listBreached(String flag, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.sla_breached = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, flag, clamp(limit));
    }

    public int countBreached(String flag) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.sla_breached = ?",
                Integer.class, flag);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by channel the request came from. */
    public List<Map<String, Object>> listBySource(String source, int limit) {
        return jdbc.query(LIST_SQL + "WHERE w.source = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, source, clamp(limit));
    }

    public int countBySource(String source) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE w.source = ?",
                Integer.class, source);
        return n == null ? 0 : n;
    }

    /** Work orders filtered by customer of the site. */
    public List<Map<String, Object>> listForCustomer(Long customerId, int limit) {
        return jdbc.query(LIST_SQL + "WHERE s.customer_id = ? ORDER BY w.created_at DESC LIMIT ?", LIST_ROW, customerId, clamp(limit));
    }

    public int countForCustomer(Long customerId) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE s.customer_id = ?",
                Integer.class, customerId);
        return n == null ? 0 : n;
    }

    /** Estimated and actual cost per status for one cost center. */
    public List<Map<String, Object>> costByStatus(String costCenterCode) {
        return jdbc.queryForList("SELECT w.status, COUNT(*) AS orders, SUM(w.estimated_cost) AS estimated, "
                + "SUM(w.actual_cost) AS actual FROM work_orders w WHERE w.cost_center_code = ? GROUP BY w.status",
                costCenterCode);
    }

    /** Average hours from raising to first response, per priority. */
    public List<Map<String, Object>> responseTimes(Timestamp since) {
        return jdbc.queryForList("SELECT w.priority, COUNT(*) AS orders, "
                + "AVG(DATEDIFF('MINUTE', w.created_at, w.first_response_at)) / 60.0 AS avg_hours "
                + "FROM work_orders w WHERE w.first_response_at IS NOT NULL AND w.created_at >= ? GROUP BY w.priority",
                since);
    }
}
