package com.workorderhub.service;

import com.workorderhub.domain.Invoice;
import com.workorderhub.domain.PartUsage;
import com.workorderhub.domain.TimeEntry;
import com.workorderhub.domain.WorkOrder;
import com.workorderhub.exception.ConflictException;
import com.workorderhub.exception.NotFoundException;
import com.workorderhub.repository.InvoiceRepository;
import com.workorderhub.repository.TechnicianRepository;
import com.workorderhub.util.CsvHelper;
import java.math.BigDecimal;
import java.sql.Date;
import java.time.Clock;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Issues invoices for completed work and renders them as CSV.
 */
@Service
public class InvoiceService {

    static final List<String> CSV_HEADERS = List.of("Invoice", "Line type", "Description", "Quantity", "Unit amount",
            "Line total");

    private final InvoiceRepository invoices;
    private final TechnicianRepository technicians;
    private final WorkOrderService workOrderService;
    private final BillingCalculator calculator;
    private final RateCardService rateCards;
    private final JdbcTemplate jdbc;
    private final Clock clock;

    public InvoiceService(InvoiceRepository invoices, TechnicianRepository technicians,
                          WorkOrderService workOrderService, BillingCalculator calculator, RateCardService rateCards,
                          JdbcTemplate jdbc, Clock clock) {
        this.invoices = invoices;
        this.technicians = technicians;
        this.workOrderService = workOrderService;
        this.calculator = calculator;
        this.rateCards = rateCards;
        this.jdbc = jdbc;
        this.clock = clock;
    }

    @Transactional
    public Invoice issueFor(Long workOrderId, String actor) {
        WorkOrder wo = workOrderService.get(workOrderId);
        if (!"COMPLETED".equals(wo.getStatus())) {
            throw new ConflictException("Only completed work orders can be invoiced");
        }
        if (invoices.findByWorkOrderId(workOrderId).isPresent()) {
            throw new ConflictException("Work order " + wo.getOrderNumber() + " already has an invoice");
        }
        BigDecimal rate = wo.getAssignedTechnicianId() == null ? BigDecimal.ZERO
                : technicians.findById(wo.getAssignedTechnicianId()).map(t -> t.getHourlyRate()).orElse(BigDecimal.ZERO);
        BigDecimal callout = "EMERGENCY".equals(wo.getPriority()) ? new BigDecimal("95.00") : new BigDecimal("45.00");
        BillingCalculator.Totals totals = calculator.calculate(timeEntries(workOrderId), rate, partUsages(workOrderId),
                callout);

        Invoice invoice = new Invoice();
        invoice.setWorkOrderId(workOrderId);
        invoice.setInvoiceNumber("INV-" + wo.getOrderNumber().substring(3));
        invoice.setStatus("ISSUED");
        invoice.setLabourTotal(totals.labour());
        invoice.setPartsTotal(totals.parts());
        invoice.setTaxTotal(totals.tax());
        invoice.setGrandTotal(totals.grandTotal());
        invoice.setCurrency(wo.getCurrency());
        invoice.setIssuedOn(LocalDate.now(clock));
        invoice.setCostCenterCode(wo.getCostCenterCode());
        Invoice saved = invoices.save(invoice);

        insertLine(saved.getId(), "LABOUR", "Labour", totals.hours(), rate, totals.labour());
        insertLine(saved.getId(), "PARTS", "Parts", BigDecimal.ONE, totals.parts(), totals.parts());
        insertLine(saved.getId(), "CALLOUT", "Call-out fee", BigDecimal.ONE, totals.callout(), totals.callout());
        insertLine(saved.getId(), "TAX", "VAT 20%", BigDecimal.ONE, totals.tax(), totals.tax());
        workOrderService.updateStatus(workOrderId, "INVOICED", actor);
        return saved;
    }

    public Invoice get(Long id) {
        return invoices.findById(id).orElseThrow(() -> new NotFoundException("Invoice " + id + " not found"));
    }

    public List<Invoice> listByStatus(String status) {
        return invoices.findByStatusOrderByIssuedOnDesc(status == null ? "ISSUED" : status);
    }

    public String toCsv(Long invoiceId) {
        Invoice invoice = get(invoiceId);
        List<List<Object>> rows = new ArrayList<>();
        jdbc.query("SELECT line_type, description, quantity, unit_amount, line_total FROM invoice_lines "
                + "WHERE invoice_id = ? ORDER BY id", rs -> {
                    List<Object> row = new ArrayList<>();
                    row.add(invoice.getInvoiceNumber());
                    row.add(rs.getString("line_type"));
                    row.add(rs.getString("description"));
                    row.add(rs.getBigDecimal("quantity"));
                    row.add(rs.getBigDecimal("unit_amount"));
                    row.add(rs.getBigDecimal("line_total"));
                    rows.add(row);
                }, invoiceId);
        return CsvHelper.toCsv(CSV_HEADERS, rows);
    }

    List<TimeEntry> timeEntries(Long workOrderId) {
        return jdbc.query("SELECT id, work_order_id, technician_id, work_date, hours, notes FROM time_entries "
                + "WHERE work_order_id = ? ORDER BY work_date", (rs, n) -> {
                    TimeEntry t = new TimeEntry();
                    t.setId(rs.getLong("id"));
                    t.setWorkOrderId(rs.getLong("work_order_id"));
                    t.setTechnicianId(rs.getLong("technician_id"));
                    Date d = rs.getDate("work_date");
                    t.setWorkDate(d == null ? null : d.toLocalDate());
                    t.setHours(rs.getBigDecimal("hours"));
                    t.setNotes(rs.getString("notes"));
                    return t;
                }, workOrderId);
    }

    List<PartUsage> partUsages(Long workOrderId) {
        return jdbc.query("SELECT id, work_order_id, part_sku, quantity, unit_price FROM part_usages "
                + "WHERE work_order_id = ?", (rs, n) -> {
                    PartUsage p = new PartUsage();
                    p.setId(rs.getLong("id"));
                    p.setWorkOrderId(rs.getLong("work_order_id"));
                    p.setPartSku(rs.getString("part_sku"));
                    p.setQuantity(rs.getInt("quantity"));
                    p.setUnitPrice(rs.getBigDecimal("unit_price"));
                    return p;
                }, workOrderId);
    }

    private void insertLine(Long invoiceId, String type, String description, BigDecimal qty, BigDecimal unit,
                            BigDecimal total) {
        jdbc.update("INSERT INTO invoice_lines (invoice_id, line_type, description, quantity, unit_amount, line_total) "
                + "VALUES (?, ?, ?, ?, ?, ?)", invoiceId, type, description, qty, unit, total);
    }
}
