package com.workorderhub.web;

import com.workorderhub.config.CurrentUser;
import com.workorderhub.domain.Invoice;
import com.workorderhub.dto.InvoiceDto;
import com.workorderhub.mapper.InvoiceMapper;
import com.workorderhub.service.InvoiceService;
import java.util.List;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService invoices;

    public InvoiceController(InvoiceService invoices) {
        this.invoices = invoices;
    }

    @GetMapping
    public List<InvoiceDto> list(@RequestParam(value = "status", required = false) String status) {
        return InvoiceMapper.toDtos(invoices.listByStatus(status));
    }

    @GetMapping("/{id}")
    public InvoiceDto get(@PathVariable Long id) {
        return InvoiceMapper.toDto(invoices.get(id));
    }

    @PostMapping("/work-order/{workOrderId}")
    public InvoiceDto issue(@PathVariable Long workOrderId, @RequestHeader(CurrentUser.HEADER) String user) {
        Invoice saved = invoices.issueFor(workOrderId, CurrentUser.normalise(user));
        return InvoiceMapper.toDto(saved);
    }

    /** Single invoice as CSV. */
    @GetMapping(value = "/{id}/csv", produces = "text/csv")
    public ResponseEntity<String> csv(@PathVariable Long id) {
        Invoice invoice = invoices.get(id);
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + invoice.getInvoiceNumber() + ".csv\"")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(invoices.toCsv(id));
    }
}
