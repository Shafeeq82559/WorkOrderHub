package com.workorderhub.web;

import com.workorderhub.service.ReportService;
import com.workorderhub.util.CsvHelper;
import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;
import java.util.Map;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reports;

    public ReportController(ReportService reports) {
        this.reports = reports;
    }

    /** Finance export for a date range: every requester's work orders, built on the server. */
    @GetMapping(value = "/work-orders.csv", produces = "text/csv")
    public ResponseEntity<String> workOrdersCsv(
            @RequestParam("from") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam("to") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + CsvHelper.fileName("work_orders", from, to) + "\"")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(reports.exportWorkOrdersCsv(from, to));
    }

    @GetMapping("/cost-centers")
    public List<Map<String, Object>> costCenters(@RequestParam("month") String month) {
        return reports.costCenterMonthly(YearMonth.parse(month));
    }

    @GetMapping("/open-by-region")
    public List<Map<String, Object>> openByRegion() {
        return reports.openByRegion();
    }

    @GetMapping("/site-hotspots")
    public List<Map<String, Object>> siteHotspots() {
        return reports.siteHotspots();
    }

    @GetMapping("/budget-burn")
    public List<Map<String, Object>> budgetBurn() {
        return reports.budgetBurn();
    }
}
