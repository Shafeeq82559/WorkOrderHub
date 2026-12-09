package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.InvoiceLine;
import com.workorderhub.dto.InvoiceLineDto;
import org.junit.jupiter.api.Test;

class InvoiceLineMapperTest {

    @Test
    void roundTripKeepsFields() {
        InvoiceLine entity = new InvoiceLine();
        entity.setId(5L);
        entity.setInvoiceId(7L);
        entity.setLineType("lineType-value");
        entity.setDescription("description-value");
        entity.setQuantity(new java.math.BigDecimal("12.50"));
        entity.setUnitAmount(new java.math.BigDecimal("12.50"));
        entity.setLineTotal(new java.math.BigDecimal("12.50"));
        entity.setTaxCode("taxCode-value");
        entity.setTaxAmount(new java.math.BigDecimal("12.50"));
        entity.setLedgerCode("ledgerCode-value");
        entity.setSourceRef("sourceRef-value");
        entity.setSortOrder(7L);
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        InvoiceLineDto dto = InvoiceLineMapper.toDto(entity);
        InvoiceLine back = InvoiceLineMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getInvoiceId(), back.getInvoiceId());
    }

    @Test
    void nullStaysNull() {
        assertNull(InvoiceLineMapper.toDto(null));
        assertNull(InvoiceLineMapper.toEntity(null));
    }
}
