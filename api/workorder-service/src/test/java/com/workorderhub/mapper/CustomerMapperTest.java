package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Customer;
import com.workorderhub.dto.CustomerDto;
import org.junit.jupiter.api.Test;

class CustomerMapperTest {

    @Test
    void roundTripKeepsFields() {
        Customer entity = new Customer();
        entity.setId(5L);
        entity.setName("name-value");
        entity.setAccountCode("accountCode-value");
        entity.setRegion("region-value");
        entity.setActive(true);
        entity.setCreatedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setLegalName("legalName-value");
        entity.setVatNumber("vatNumber-value");
        entity.setBillingEmail("billingEmail-value");
        entity.setBillingAddress("billingAddress-value");
        entity.setPaymentTermsDays(7L);
        entity.setCreditLimit(new java.math.BigDecimal("12.50"));
        entity.setAccountManager("accountManager-value");
        entity.setSector("sector-value");
        entity.setContractStart(java.time.LocalDate.of(2026, 3, 4));
        entity.setContractEnd(java.time.LocalDate.of(2026, 3, 4));
        entity.setSlaTier("slaTier-value");
        entity.setPurchaseOrderRequired("purchaseOrderRequired-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        CustomerDto dto = CustomerMapper.toDto(entity);
        Customer back = CustomerMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getName(), back.getName());
    }

    @Test
    void nullStaysNull() {
        assertNull(CustomerMapper.toDto(null));
        assertNull(CustomerMapper.toEntity(null));
    }
}
