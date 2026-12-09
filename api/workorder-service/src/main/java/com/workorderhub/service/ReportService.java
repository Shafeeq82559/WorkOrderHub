package com.workorderhub.service;

import com.workorderhub.util.CsvHelper;
import java.math.BigDecimal;
import java.sql.Timestamp;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

/**
 * Server-side reports for finance and operations. Each report runs one SQL query and can be returned as rows
 * (JSON) or rendered to CSV.
 */
@Service
public class ReportService {

    private static final Logger LOG = LoggerFactory.getLogger(ReportService.class);

    static final List<String> WORK_ORDER_EXPORT_HEADERS = List.of("Order number", "Created", "Site", "City",
            "Category", "Priority", "Status", "Requester", "Cost center", "Estimated cost", "Currency");

    private final JdbcTemplate jdbc;

    public ReportService(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /**
     * Finance export of every work order raised in a date range (all requesters). Used by the admin console's
     * "Download report" button; the CSV is built here, on the server.
     */
    public String exportWorkOrdersCsv(LocalDate from, LocalDate to) {
        List<List<Object>> rows = new ArrayList<>();
        jdbc.query("SELECT w.order_number, w.created_at, s.name AS site_name, s.city, w.category, w.priority, "
                        + "w.status, w.requester_email, w.cost_center_code, w.estimated_cost, w.currency "
                        + "FROM work_orders w JOIN sites s ON s.id = w.site_id "
                        + "WHERE w.created_at >= ? AND w.created_at < ? ORDER BY w.created_at",
                rs -> {
                    List<Object> row = new ArrayList<>();
                    row.add(rs.getString("order_number"));
                    Timestamp created = rs.getTimestamp("created_at");
                    row.add(created == null ? null : created.toLocalDateTime());
                    row.add(rs.getString("site_name"));
                    row.add(rs.getString("city"));
                    row.add(rs.getString("category"));
                    row.add(rs.getString("priority"));
                    row.add(rs.getString("status"));
                    row.add(rs.getString("requester_email"));
                    row.add(rs.getString("cost_center_code"));
                    row.add(rs.getBigDecimal("estimated_cost"));
                    row.add(rs.getString("currency"));
                    rows.add(row);
                },
                Timestamp.valueOf(from.atStartOfDay()), Timestamp.valueOf(to.plusDays(1).atStartOfDay()));
        LOG.info("Work order export {}..{}: {} rows", from, to, rows.size());
        return CsvHelper.toCsv(WORK_ORDER_EXPORT_HEADERS, rows);
    }

    /** Billing summary: invoiced totals per cost center for one month. */
    public List<Map<String, Object>> costCenterMonthly(YearMonth month) {
        LocalDate from = month.atDay(1);
        LocalDate to = month.atEndOfMonth();
        List<Map<String, Object>> out = new ArrayList<>();
        jdbc.query("SELECT i.cost_center_code, COUNT(*) AS invoices, SUM(i.labour_total) AS labour, "
                        + "SUM(i.parts_total) AS parts, SUM(i.tax_total) AS tax, SUM(i.grand_total) AS total "
                        + "FROM invoices i WHERE i.issued_on BETWEEN ? AND ? AND i.status <> 'VOID' "
                        + "GROUP BY i.cost_center_code ORDER BY i.cost_center_code",
                rs -> {
                    Map<String, Object> row = new LinkedHashMap<>();
                    row.put("costCenter", rs.getString("cost_center_code"));
                    row.put("month", month.toString());
                    row.put("invoices", rs.getInt("invoices"));
                    row.put("labour", nz(rs.getBigDecimal("labour")));
                    row.put("parts", nz(rs.getBigDecimal("parts")));
                    row.put("tax", nz(rs.getBigDecimal("tax")));
                    row.put("total", nz(rs.getBigDecimal("total")));
                    out.add(row);
                },
                java.sql.Date.valueOf(from), java.sql.Date.valueOf(to));
        return out;
    }

    public String costCenterMonthlyCsv(YearMonth month) {
        return toCsv(costCenterMonthly(month));
    }

    static String toCsv(List<Map<String, Object>> rows) {
        if (rows.isEmpty()) {
            return "";
        }
        List<String> headers = new ArrayList<>(rows.get(0).keySet());
        List<List<Object>> body = new ArrayList<>();
        for (Map<String, Object> row : rows) {
            body.add(new ArrayList<>(row.values()));
        }
        return CsvHelper.toCsv(headers, body);
    }

    static BigDecimal nz(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    private List<Map<String, Object>> run(String name, String sql, Object... args) {
        long started = System.currentTimeMillis();
        List<Map<String, Object>> rows = jdbc.queryForList(sql, args);
        LOG.debug("Report {} returned {} rows in {} ms", name, rows.size(), System.currentTimeMillis() - started);
        return rows;
    }

    /** Open work orders per region. */
    public List<Map<String, Object>> openByRegion() {
        return run("openByRegion", "SELECT r.region, COUNT(*) AS open_orders FROM work_orders w JOIN sites s ON s.id = w.site_id JOIN customers r ON r.id = s.customer_id WHERE w.status IN ('SUBMITTED','APPROVED','IN_PROGRESS') GROUP BY r.region ORDER BY r.region");
    }

    public String openByRegionCsv() {
        return toCsv(openByRegion());
    }

    /** Open work orders per region: row count and numeric column totals, for the report header. */
    public Map<String, Object> openByRegionSummary() {
        List<Map<String, Object>> rows = openByRegion();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "openByRegion");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Open work orders per region, first {@code limit} rows only. */
    public List<Map<String, Object>> openByRegionTop(int limit) {
        List<Map<String, Object>> rows = openByRegion();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Work orders past their response time. */
    public List<Map<String, Object>> slaBreaches(Timestamp asOf) {
        return run("slaBreaches", "SELECT w.order_number, w.priority, w.due_by, w.status FROM work_orders w WHERE w.due_by < ? AND w.assigned_technician_id IS NULL AND w.status IN ('SUBMITTED','APPROVED') ORDER BY w.due_by", asOf);
    }

    public String slaBreachesCsv(Timestamp asOf) {
        return toCsv(slaBreaches(asOf));
    }

    /** Work orders past their response time: row count and numeric column totals, for the report header. */
    public Map<String, Object> slaBreachesSummary(Timestamp asOf) {
        List<Map<String, Object>> rows = slaBreaches(asOf);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "slaBreaches");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Work orders past their response time, first {@code limit} rows only. */
    public List<Map<String, Object>> slaBreachesTop(Timestamp asOf, int limit) {
        List<Map<String, Object>> rows = slaBreaches(asOf);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Hours booked per technician. */
    public List<Map<String, Object>> technicianUtilisation(java.sql.Date from, java.sql.Date to) {
        return run("technicianUtilisation", "SELECT t.full_name, SUM(e.hours) AS hours FROM time_entries e JOIN technicians t ON t.id = e.technician_id WHERE e.work_date BETWEEN ? AND ? GROUP BY t.full_name ORDER BY hours DESC", from, to);
    }

    public String technicianUtilisationCsv(java.sql.Date from, java.sql.Date to) {
        return toCsv(technicianUtilisation(from, to));
    }

    /** Hours booked per technician: row count and numeric column totals, for the report header. */
    public Map<String, Object> technicianUtilisationSummary(java.sql.Date from, java.sql.Date to) {
        List<Map<String, Object>> rows = technicianUtilisation(from, to);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "technicianUtilisation");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Hours booked per technician, first {@code limit} rows only. */
    public List<Map<String, Object>> technicianUtilisationTop(java.sql.Date from, java.sql.Date to, int limit) {
        List<Map<String, Object>> rows = technicianUtilisation(from, to);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Work orders per category. */
    public List<Map<String, Object>> categoryVolumes(Timestamp since) {
        return run("categoryVolumes", "SELECT w.category, COUNT(*) AS orders, SUM(w.estimated_cost) AS estimated FROM work_orders w WHERE w.created_at >= ? GROUP BY w.category ORDER BY orders DESC", since);
    }

    public String categoryVolumesCsv(Timestamp since) {
        return toCsv(categoryVolumes(since));
    }

    /** Work orders per category: row count and numeric column totals, for the report header. */
    public Map<String, Object> categoryVolumesSummary(Timestamp since) {
        List<Map<String, Object>> rows = categoryVolumes(since);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "categoryVolumes");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Work orders per category, first {@code limit} rows only. */
    public List<Map<String, Object>> categoryVolumesTop(Timestamp since, int limit) {
        List<Map<String, Object>> rows = categoryVolumes(since);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Parts spend per SKU. */
    public List<Map<String, Object>> partsSpendBySku() {
        return run("partsSpendBySku", "SELECT p.part_sku, SUM(p.quantity) AS qty, SUM(p.quantity * p.unit_price) AS spend FROM part_usages p GROUP BY p.part_sku ORDER BY spend DESC");
    }

    public String partsSpendBySkuCsv() {
        return toCsv(partsSpendBySku());
    }

    /** Parts spend per SKU: row count and numeric column totals, for the report header. */
    public Map<String, Object> partsSpendBySkuSummary() {
        List<Map<String, Object>> rows = partsSpendBySku();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "partsSpendBySku");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Parts spend per SKU, first {@code limit} rows only. */
    public List<Map<String, Object>> partsSpendBySkuTop(int limit) {
        List<Map<String, Object>> rows = partsSpendBySku();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Hours from request to decision per approval level. */
    public List<Map<String, Object>> approvalTurnaround() {
        return run("approvalTurnaround", "SELECT a.approval_level, AVG(DATEDIFF('HOUR', a.requested_at, a.decided_at)) AS avg_hours FROM approvals a WHERE a.decided_at IS NOT NULL GROUP BY a.approval_level");
    }

    public String approvalTurnaroundCsv() {
        return toCsv(approvalTurnaround());
    }

    /** Hours from request to decision per approval level: row count and numeric column totals, for the report header. */
    public Map<String, Object> approvalTurnaroundSummary() {
        List<Map<String, Object>> rows = approvalTurnaround();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "approvalTurnaround");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Hours from request to decision per approval level, first {@code limit} rows only. */
    public List<Map<String, Object>> approvalTurnaroundTop(int limit) {
        List<Map<String, Object>> rows = approvalTurnaround();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Rejected approvals with reasons. */
    public List<Map<String, Object>> rejectionsByReason(Timestamp since) {
        return run("rejectionsByReason", "SELECT w.order_number, a.approver_email, a.reason, a.decided_at FROM approvals a JOIN work_orders w ON w.id = a.work_order_id WHERE a.decision = 'REJECTED' AND a.decided_at >= ? ORDER BY a.decided_at DESC", since);
    }

    public String rejectionsByReasonCsv(Timestamp since) {
        return toCsv(rejectionsByReason(since));
    }

    /** Rejected approvals with reasons: row count and numeric column totals, for the report header. */
    public Map<String, Object> rejectionsByReasonSummary(Timestamp since) {
        List<Map<String, Object>> rows = rejectionsByReason(since);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "rejectionsByReason");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Rejected approvals with reasons, first {@code limit} rows only. */
    public List<Map<String, Object>> rejectionsByReasonTop(Timestamp since, int limit) {
        List<Map<String, Object>> rows = rejectionsByReason(since);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Issued invoices by age. */
    public List<Map<String, Object>> invoiceAgeing(java.sql.Date before) {
        return run("invoiceAgeing", "SELECT i.invoice_number, i.issued_on, i.grand_total, i.cost_center_code FROM invoices i WHERE i.status = 'ISSUED' AND i.issued_on < ? ORDER BY i.issued_on", before);
    }

    public String invoiceAgeingCsv(java.sql.Date before) {
        return toCsv(invoiceAgeing(before));
    }

    /** Issued invoices by age: row count and numeric column totals, for the report header. */
    public Map<String, Object> invoiceAgeingSummary(java.sql.Date before) {
        List<Map<String, Object>> rows = invoiceAgeing(before);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "invoiceAgeing");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Issued invoices by age, first {@code limit} rows only. */
    public List<Map<String, Object>> invoiceAgeingTop(java.sql.Date before, int limit) {
        List<Map<String, Object>> rows = invoiceAgeing(before);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Sites with the most work orders. */
    public List<Map<String, Object>> siteHotspots() {
        return run("siteHotspots", "SELECT s.name, s.city, COUNT(*) AS orders FROM work_orders w JOIN sites s ON s.id = w.site_id GROUP BY s.name, s.city ORDER BY orders DESC LIMIT 50");
    }

    public String siteHotspotsCsv() {
        return toCsv(siteHotspots());
    }

    /** Sites with the most work orders: row count and numeric column totals, for the report header. */
    public Map<String, Object> siteHotspotsSummary() {
        List<Map<String, Object>> rows = siteHotspots();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "siteHotspots");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Sites with the most work orders, first {@code limit} rows only. */
    public List<Map<String, Object>> siteHotspotsTop(int limit) {
        List<Map<String, Object>> rows = siteHotspots();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Assets with repeat faults. */
    public List<Map<String, Object>> assetFailures() {
        return run("assetFailures", "SELECT a.asset_tag, a.category, COUNT(*) AS faults FROM work_orders w JOIN assets a ON a.id = w.asset_id GROUP BY a.asset_tag, a.category HAVING COUNT(*) > 2 ORDER BY faults DESC");
    }

    public String assetFailuresCsv() {
        return toCsv(assetFailures());
    }

    /** Assets with repeat faults: row count and numeric column totals, for the report header. */
    public Map<String, Object> assetFailuresSummary() {
        List<Map<String, Object>> rows = assetFailures();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "assetFailures");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Assets with repeat faults, first {@code limit} rows only. */
    public List<Map<String, Object>> assetFailuresTop(int limit) {
        List<Map<String, Object>> rows = assetFailures();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Emergency work orders raised. */
    public List<Map<String, Object>> emergencyLog(Timestamp since) {
        return run("emergencyLog", "SELECT w.order_number, w.created_at, w.status, w.due_by FROM work_orders w WHERE w.priority = 'EMERGENCY' AND w.created_at >= ? ORDER BY w.created_at DESC", since);
    }

    public String emergencyLogCsv(Timestamp since) {
        return toCsv(emergencyLog(since));
    }

    /** Emergency work orders raised: row count and numeric column totals, for the report header. */
    public Map<String, Object> emergencyLogSummary(Timestamp since) {
        List<Map<String, Object>> rows = emergencyLog(since);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "emergencyLog");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Emergency work orders raised, first {@code limit} rows only. */
    public List<Map<String, Object>> emergencyLogTop(Timestamp since, int limit) {
        List<Map<String, Object>> rows = emergencyLog(since);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Open jobs per crew. */
    public List<Map<String, Object>> crewWorkload() {
        return run("crewWorkload", "SELECT c.name, COUNT(w.id) AS open_jobs FROM crews c JOIN technicians t ON t.crew_id = c.id LEFT JOIN work_orders w ON w.assigned_technician_id = t.id AND w.status = 'IN_PROGRESS' GROUP BY c.name ORDER BY open_jobs DESC");
    }

    public String crewWorkloadCsv() {
        return toCsv(crewWorkload());
    }

    /** Open jobs per crew: row count and numeric column totals, for the report header. */
    public Map<String, Object> crewWorkloadSummary() {
        List<Map<String, Object>> rows = crewWorkload();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "crewWorkload");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Open jobs per crew, first {@code limit} rows only. */
    public List<Map<String, Object>> crewWorkloadTop(int limit) {
        List<Map<String, Object>> rows = crewWorkload();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Rate cards valid on a day. */
    public List<Map<String, Object>> rateCardCoverage(java.sql.Date day, java.sql.Date day2) {
        return run("rateCardCoverage", "SELECT r.region, r.category, r.hourly_rate, r.callout_fee FROM rate_cards r WHERE r.valid_from <= ? AND (r.valid_to IS NULL OR r.valid_to >= ?) ORDER BY r.region, r.category", day, day2);
    }

    public String rateCardCoverageCsv(java.sql.Date day, java.sql.Date day2) {
        return toCsv(rateCardCoverage(day, day2));
    }

    /** Rate cards valid on a day: row count and numeric column totals, for the report header. */
    public Map<String, Object> rateCardCoverageSummary(java.sql.Date day, java.sql.Date day2) {
        List<Map<String, Object>> rows = rateCardCoverage(day, day2);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "rateCardCoverage");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Rate cards valid on a day, first {@code limit} rows only. */
    public List<Map<String, Object>> rateCardCoverageTop(java.sql.Date day, java.sql.Date day2, int limit) {
        List<Map<String, Object>> rows = rateCardCoverage(day, day2);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Cost center spend against budget. */
    public List<Map<String, Object>> budgetBurn() {
        return run("budgetBurn", "SELECT c.code, c.budget, COALESCE(SUM(i.grand_total), 0) AS spent FROM cost_centers c LEFT JOIN invoices i ON i.cost_center_code = c.code GROUP BY c.code, c.budget ORDER BY c.code");
    }

    public String budgetBurnCsv() {
        return toCsv(budgetBurn());
    }

    /** Cost center spend against budget: row count and numeric column totals, for the report header. */
    public Map<String, Object> budgetBurnSummary() {
        List<Map<String, Object>> rows = budgetBurn();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "budgetBurn");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Cost center spend against budget, first {@code limit} rows only. */
    public List<Map<String, Object>> budgetBurnTop(int limit) {
        List<Map<String, Object>> rows = budgetBurn();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Cancelled work orders. */
    public List<Map<String, Object>> cancellations(Timestamp since) {
        return run("cancellations", "SELECT w.order_number, w.updated_at, w.requester_email FROM work_orders w WHERE w.status = 'CANCELLED' AND w.updated_at >= ? ORDER BY w.updated_at DESC", since);
    }

    public String cancellationsCsv(Timestamp since) {
        return toCsv(cancellations(since));
    }

    /** Cancelled work orders: row count and numeric column totals, for the report header. */
    public Map<String, Object> cancellationsSummary(Timestamp since) {
        List<Map<String, Object>> rows = cancellations(since);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "cancellations");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Cancelled work orders, first {@code limit} rows only. */
    public List<Map<String, Object>> cancellationsTop(Timestamp since, int limit) {
        List<Map<String, Object>> rows = cancellations(since);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Audit events for a period. */
    public List<Map<String, Object>> auditTrail(Timestamp from, Timestamp to) {
        return run("auditTrail", "SELECT e.entity_type, e.entity_id, e.action, e.actor, e.occurred_at FROM audit_events e WHERE e.occurred_at BETWEEN ? AND ? ORDER BY e.occurred_at", from, to);
    }

    public String auditTrailCsv(Timestamp from, Timestamp to) {
        return toCsv(auditTrail(from, to));
    }

    /** Audit events for a period: row count and numeric column totals, for the report header. */
    public Map<String, Object> auditTrailSummary(Timestamp from, Timestamp to) {
        List<Map<String, Object>> rows = auditTrail(from, to);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "auditTrail");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Audit events for a period, first {@code limit} rows only. */
    public List<Map<String, Object>> auditTrailTop(Timestamp from, Timestamp to, int limit) {
        List<Map<String, Object>> rows = auditTrail(from, to);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Queued notifications. */
    public List<Map<String, Object>> notificationBacklog() {
        return run("notificationBacklog", "SELECT n.channel, COUNT(*) AS queued FROM notifications n WHERE n.status = 'QUEUED' GROUP BY n.channel");
    }

    public String notificationBacklogCsv() {
        return toCsv(notificationBacklog());
    }

    /** Queued notifications: row count and numeric column totals, for the report header. */
    public Map<String, Object> notificationBacklogSummary() {
        List<Map<String, Object>> rows = notificationBacklog();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "notificationBacklog");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Queued notifications, first {@code limit} rows only. */
    public List<Map<String, Object>> notificationBacklogTop(int limit) {
        List<Map<String, Object>> rows = notificationBacklog();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Attachment storage per work order. */
    public List<Map<String, Object>> attachmentsVolume() {
        return run("attachmentsVolume", "SELECT w.order_number, COUNT(a.id) AS files, SUM(a.size_bytes) AS bytes FROM attachments a JOIN work_orders w ON w.id = a.work_order_id GROUP BY w.order_number ORDER BY bytes DESC LIMIT 100");
    }

    public String attachmentsVolumeCsv() {
        return toCsv(attachmentsVolume());
    }

    /** Attachment storage per work order: row count and numeric column totals, for the report header. */
    public Map<String, Object> attachmentsVolumeSummary() {
        List<Map<String, Object>> rows = attachmentsVolume();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "attachmentsVolume");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Attachment storage per work order, first {@code limit} rows only. */
    public List<Map<String, Object>> attachmentsVolumeTop(int limit) {
        List<Map<String, Object>> rows = attachmentsVolume();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Technician certificates expiring soon. */
    public List<Map<String, Object>> skillsExpiring(java.sql.Date from, java.sql.Date to) {
        return run("skillsExpiring", "SELECT t.full_name, k.code, k.certified_until FROM skills k JOIN technicians t ON t.id = k.technician_id WHERE k.certified_until BETWEEN ? AND ? ORDER BY k.certified_until", from, to);
    }

    public String skillsExpiringCsv(java.sql.Date from, java.sql.Date to) {
        return toCsv(skillsExpiring(from, to));
    }

    /** Technician certificates expiring soon: row count and numeric column totals, for the report header. */
    public Map<String, Object> skillsExpiringSummary(java.sql.Date from, java.sql.Date to) {
        List<Map<String, Object>> rows = skillsExpiring(from, to);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "skillsExpiring");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Technician certificates expiring soon, first {@code limit} rows only. */
    public List<Map<String, Object>> skillsExpiringTop(java.sql.Date from, java.sql.Date to, int limit) {
        List<Map<String, Object>> rows = skillsExpiring(from, to);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Work orders per requester. */
    public List<Map<String, Object>> requesterActivity(Timestamp since) {
        return run("requesterActivity", "SELECT w.requester_email, COUNT(*) AS orders, SUM(w.estimated_cost) AS estimated FROM work_orders w WHERE w.created_at >= ? GROUP BY w.requester_email ORDER BY orders DESC", since);
    }

    public String requesterActivityCsv(Timestamp since) {
        return toCsv(requesterActivity(since));
    }

    /** Work orders per requester: row count and numeric column totals, for the report header. */
    public Map<String, Object> requesterActivitySummary(Timestamp since) {
        List<Map<String, Object>> rows = requesterActivity(since);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "requesterActivity");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Work orders per requester, first {@code limit} rows only. */
    public List<Map<String, Object>> requesterActivityTop(Timestamp since, int limit) {
        List<Map<String, Object>> rows = requesterActivity(since);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Task completion per work order. */
    public List<Map<String, Object>> taskCompletion() {
        return run("taskCompletion", "SELECT w.order_number, COUNT(t.id) AS tasks, SUM(CASE WHEN t.status = 'DONE' THEN 1 ELSE 0 END) AS done FROM work_orders w JOIN work_order_tasks t ON t.work_order_id = w.id GROUP BY w.order_number");
    }

    public String taskCompletionCsv() {
        return toCsv(taskCompletion());
    }

    /** Task completion per work order: row count and numeric column totals, for the report header. */
    public Map<String, Object> taskCompletionSummary() {
        List<Map<String, Object>> rows = taskCompletion();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "taskCompletion");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Task completion per work order, first {@code limit} rows only. */
    public List<Map<String, Object>> taskCompletionTop(int limit) {
        List<Map<String, Object>> rows = taskCompletion();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Labour and parts split per month. */
    public List<Map<String, Object>> labourVsParts() {
        return run("labourVsParts", "SELECT YEAR(i.issued_on) AS yr, MONTH(i.issued_on) AS mon, SUM(i.labour_total) AS labour, SUM(i.parts_total) AS parts FROM invoices i GROUP BY YEAR(i.issued_on), MONTH(i.issued_on) ORDER BY yr, mon");
    }

    public String labourVsPartsCsv() {
        return toCsv(labourVsParts());
    }

    /** Labour and parts split per month: row count and numeric column totals, for the report header. */
    public Map<String, Object> labourVsPartsSummary() {
        List<Map<String, Object>> rows = labourVsParts();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "labourVsParts");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Labour and parts split per month, first {@code limit} rows only. */
    public List<Map<String, Object>> labourVsPartsTop(int limit) {
        List<Map<String, Object>> rows = labourVsParts();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Overdue jobs per technician. */
    public List<Map<String, Object>> overdueByTechnician(Timestamp asOf) {
        return run("overdueByTechnician", "SELECT t.full_name, COUNT(*) AS overdue FROM work_orders w JOIN technicians t ON t.id = w.assigned_technician_id WHERE w.due_by < ? AND w.status = 'IN_PROGRESS' GROUP BY t.full_name ORDER BY overdue DESC", asOf);
    }

    public String overdueByTechnicianCsv(Timestamp asOf) {
        return toCsv(overdueByTechnician(asOf));
    }

    /** Overdue jobs per technician: row count and numeric column totals, for the report header. */
    public Map<String, Object> overdueByTechnicianSummary(Timestamp asOf) {
        List<Map<String, Object>> rows = overdueByTechnician(asOf);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "overdueByTechnician");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Overdue jobs per technician, first {@code limit} rows only. */
    public List<Map<String, Object>> overdueByTechnicianTop(Timestamp asOf, int limit) {
        List<Map<String, Object>> rows = overdueByTechnician(asOf);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Jobs completed on the first visit. */
    public List<Map<String, Object>> firstTimeFix() {
        return run("firstTimeFix", "SELECT w.category, COUNT(*) AS jobs FROM work_orders w WHERE w.status IN ('COMPLETED','INVOICED') AND w.parent_work_order_id IS NULL GROUP BY w.category");
    }

    public String firstTimeFixCsv() {
        return toCsv(firstTimeFix());
    }

    /** Jobs completed on the first visit: row count and numeric column totals, for the report header. */
    public Map<String, Object> firstTimeFixSummary() {
        List<Map<String, Object>> rows = firstTimeFix();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "firstTimeFix");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Jobs completed on the first visit, first {@code limit} rows only. */
    public List<Map<String, Object>> firstTimeFixTop(int limit) {
        List<Map<String, Object>> rows = firstTimeFix();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Follow-up jobs per parent. */
    public List<Map<String, Object>> repeatVisits() {
        return run("repeatVisits", "SELECT p.order_number, COUNT(c.id) AS follow_ups FROM work_orders c JOIN work_orders p ON p.id = c.parent_work_order_id GROUP BY p.order_number ORDER BY follow_ups DESC");
    }

    public String repeatVisitsCsv() {
        return toCsv(repeatVisits());
    }

    /** Follow-up jobs per parent: row count and numeric column totals, for the report header. */
    public Map<String, Object> repeatVisitsSummary() {
        List<Map<String, Object>> rows = repeatVisits();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "repeatVisits");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Follow-up jobs per parent, first {@code limit} rows only. */
    public List<Map<String, Object>> repeatVisitsTop(int limit) {
        List<Map<String, Object>> rows = repeatVisits();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Technician mileage per month. */
    public List<Map<String, Object>> mileageClaims(java.sql.Date from, java.sql.Date to) {
        return run("mileageClaims", "SELECT t.full_name, SUM(e.mileage) AS miles FROM time_entries e JOIN technicians t ON t.id = e.technician_id WHERE e.work_date BETWEEN ? AND ? GROUP BY t.full_name", from, to);
    }

    public String mileageClaimsCsv(java.sql.Date from, java.sql.Date to) {
        return toCsv(mileageClaims(from, to));
    }

    /** Technician mileage per month: row count and numeric column totals, for the report header. */
    public Map<String, Object> mileageClaimsSummary(java.sql.Date from, java.sql.Date to) {
        List<Map<String, Object>> rows = mileageClaims(from, to);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "mileageClaims");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Technician mileage per month, first {@code limit} rows only. */
    public List<Map<String, Object>> mileageClaimsTop(java.sql.Date from, java.sql.Date to, int limit) {
        List<Map<String, Object>> rows = mileageClaims(from, to);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Invoices paid in a period. */
    public List<Map<String, Object>> paidInvoices(java.sql.Date from, java.sql.Date to) {
        return run("paidInvoices", "SELECT i.invoice_number, i.paid_on, i.paid_amount, i.payment_method FROM invoices i WHERE i.paid_on BETWEEN ? AND ? ORDER BY i.paid_on", from, to);
    }

    public String paidInvoicesCsv(java.sql.Date from, java.sql.Date to) {
        return toCsv(paidInvoices(from, to));
    }

    /** Invoices paid in a period: row count and numeric column totals, for the report header. */
    public Map<String, Object> paidInvoicesSummary(java.sql.Date from, java.sql.Date to) {
        List<Map<String, Object>> rows = paidInvoices(from, to);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "paidInvoices");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Invoices paid in a period, first {@code limit} rows only. */
    public List<Map<String, Object>> paidInvoicesTop(java.sql.Date from, java.sql.Date to, int limit) {
        List<Map<String, Object>> rows = paidInvoices(from, to);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Invoices with credit notes. */
    public List<Map<String, Object>> creditNotes() {
        return run("creditNotes", "SELECT i.invoice_number, i.credit_note_ref, i.grand_total FROM invoices i WHERE i.credit_note_ref IS NOT NULL ORDER BY i.issued_on DESC");
    }

    public String creditNotesCsv() {
        return toCsv(creditNotes());
    }

    /** Invoices with credit notes: row count and numeric column totals, for the report header. */
    public Map<String, Object> creditNotesSummary() {
        List<Map<String, Object>> rows = creditNotes();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "creditNotes");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Invoices with credit notes, first {@code limit} rows only. */
    public List<Map<String, Object>> creditNotesTop(int limit) {
        List<Map<String, Object>> rows = creditNotes();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Assets due a service. */
    public List<Map<String, Object>> assetServiceDue(java.sql.Date by) {
        return run("assetServiceDue", "SELECT a.asset_tag, a.category, a.next_service_due FROM assets a WHERE a.next_service_due <= ? ORDER BY a.next_service_due", by);
    }

    public String assetServiceDueCsv(java.sql.Date by) {
        return toCsv(assetServiceDue(by));
    }

    /** Assets due a service: row count and numeric column totals, for the report header. */
    public Map<String, Object> assetServiceDueSummary(java.sql.Date by) {
        List<Map<String, Object>> rows = assetServiceDue(by);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "assetServiceDue");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Assets due a service, first {@code limit} rows only. */
    public List<Map<String, Object>> assetServiceDueTop(java.sql.Date by, int limit) {
        List<Map<String, Object>> rows = assetServiceDue(by);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Asset warranties ending soon. */
    public List<Map<String, Object>> warrantyExpiring(java.sql.Date from, java.sql.Date to) {
        return run("warrantyExpiring", "SELECT a.asset_tag, a.manufacturer, a.warranty_until FROM assets a WHERE a.warranty_until BETWEEN ? AND ? ORDER BY a.warranty_until", from, to);
    }

    public String warrantyExpiringCsv(java.sql.Date from, java.sql.Date to) {
        return toCsv(warrantyExpiring(from, to));
    }

    /** Asset warranties ending soon: row count and numeric column totals, for the report header. */
    public Map<String, Object> warrantyExpiringSummary(java.sql.Date from, java.sql.Date to) {
        List<Map<String, Object>> rows = warrantyExpiring(from, to);
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "warrantyExpiring");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Asset warranties ending soon, first {@code limit} rows only. */
    public List<Map<String, Object>> warrantyExpiringTop(java.sql.Date from, java.sql.Date to, int limit) {
        List<Map<String, Object>> rows = warrantyExpiring(from, to);
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Invoiced total per customer. */
    public List<Map<String, Object>> customerSpend() {
        return run("customerSpend", "SELECT c.name, SUM(i.grand_total) AS total FROM invoices i JOIN customers c ON c.id = i.customer_id GROUP BY c.name ORDER BY total DESC");
    }

    public String customerSpendCsv() {
        return toCsv(customerSpend());
    }

    /** Invoiced total per customer: row count and numeric column totals, for the report header. */
    public Map<String, Object> customerSpendSummary() {
        List<Map<String, Object>> rows = customerSpend();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "customerSpend");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Invoiced total per customer, first {@code limit} rows only. */
    public List<Map<String, Object>> customerSpendTop(int limit) {
        List<Map<String, Object>> rows = customerSpend();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Approvals escalated past their due time. */
    public List<Map<String, Object>> escalatedApprovals() {
        return run("escalatedApprovals", "SELECT w.order_number, a.approval_level, a.escalated_to, a.due_by FROM approvals a JOIN work_orders w ON w.id = a.work_order_id WHERE a.escalated_to IS NOT NULL ORDER BY a.due_by");
    }

    public String escalatedApprovalsCsv() {
        return toCsv(escalatedApprovals());
    }

    /** Approvals escalated past their due time: row count and numeric column totals, for the report header. */
    public Map<String, Object> escalatedApprovalsSummary() {
        List<Map<String, Object>> rows = escalatedApprovals();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "escalatedApprovals");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Approvals escalated past their due time, first {@code limit} rows only. */
    public List<Map<String, Object>> escalatedApprovalsTop(int limit) {
        List<Map<String, Object>> rows = escalatedApprovals();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Notifications that failed to send. */
    public List<Map<String, Object>> failedNotifications() {
        return run("failedNotifications", "SELECT n.recipient_email, n.subject, n.attempts, n.last_error FROM notifications n WHERE n.status = 'FAILED' ORDER BY n.created_at DESC");
    }

    public String failedNotificationsCsv() {
        return toCsv(failedNotifications());
    }

    /** Notifications that failed to send: row count and numeric column totals, for the report header. */
    public Map<String, Object> failedNotificationsSummary() {
        List<Map<String, Object>> rows = failedNotifications();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "failedNotifications");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Notifications that failed to send, first {@code limit} rows only. */
    public List<Map<String, Object>> failedNotificationsTop(int limit) {
        List<Map<String, Object>> rows = failedNotifications();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }

    /** Work at listed buildings. */
    public List<Map<String, Object>> listedBuildingJobs() {
        return run("listedBuildingJobs", "SELECT w.order_number, s.name, w.category FROM work_orders w JOIN sites s ON s.id = w.site_id WHERE s.listed_building = 'Y' ORDER BY w.created_at DESC");
    }

    public String listedBuildingJobsCsv() {
        return toCsv(listedBuildingJobs());
    }

    /** Work at listed buildings: row count and numeric column totals, for the report header. */
    public Map<String, Object> listedBuildingJobsSummary() {
        List<Map<String, Object>> rows = listedBuildingJobs();
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("report", "listedBuildingJobs");
        summary.put("rows", rows.size());
        for (Map<String, Object> row : rows) {
            for (Map.Entry<String, Object> cell : row.entrySet()) {
                if (cell.getValue() instanceof Number) {
                    BigDecimal current = (BigDecimal) summary.getOrDefault("total_" + cell.getKey(), BigDecimal.ZERO);
                    summary.put("total_" + cell.getKey(), current.add(new BigDecimal(cell.getValue().toString())));
                }
            }
        }
        return summary;
    }

    /** Work at listed buildings, first {@code limit} rows only. */
    public List<Map<String, Object>> listedBuildingJobsTop(int limit) {
        List<Map<String, Object>> rows = listedBuildingJobs();
        return rows.size() > limit ? new ArrayList<>(rows.subList(0, limit)) : rows;
    }
}
