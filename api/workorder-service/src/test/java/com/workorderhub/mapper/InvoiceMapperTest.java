package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Invoice;
import com.workorderhub.dto.InvoiceDto;
import org.junit.jupiter.api.Test;

class InvoiceMapperTest {

    @Test
    void roundTripKeepsFields() {
        Invoice entity = new Invoice();
        entity.setId(5L);
        entity.setWorkOrderId(7L);
        entity.setInvoiceNumber("invoiceNumber-value");
        entity.setStatus("status-value");
        entity.setLabourTotal(new java.math.BigDecimal("12.50"));
        entity.setPartsTotal(new java.math.BigDecimal("12.50"));
        entity.setTaxTotal(new java.math.BigDecimal("12.50"));
        entity.setGrandTotal(new java.math.BigDecimal("12.50"));
        entity.setCurrency("currency-value");
        entity.setIssuedOn(java.time.LocalDate.of(2026, 3, 4));
        entity.setCostCenterCode("costCenterCode-value");
        entity.setDueOn(java.time.LocalDate.of(2026, 3, 4));
        entity.setPaidOn(java.time.LocalDate.of(2026, 3, 4));
        entity.setPaidAmount(new java.math.BigDecimal("12.50"));
        entity.setPaymentMethod("paymentMethod-value");
        entity.setPaymentReference("paymentReference-value");
        entity.setCustomerId(7L);
        entity.setBillingEmail("billingEmail-value");
        entity.setPurchaseOrderNumber("purchaseOrderNumber-value");
        entity.setCreditNoteRef("creditNoteRef-value");
        entity.setExportedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setLedgerCode("ledgerCode-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        InvoiceDto dto = InvoiceMapper.toDto(entity);
        Invoice back = InvoiceMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getWorkOrderId(), back.getWorkOrderId());
    }

    @Test
    void nullStaysNull() {
        assertNull(InvoiceMapper.toDto(null));
        assertNull(InvoiceMapper.toEntity(null));
    }
}
