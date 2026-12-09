package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.CostCenter;
import com.workorderhub.dto.CostCenterDto;
import org.junit.jupiter.api.Test;

class CostCenterMapperTest {

    @Test
    void roundTripKeepsFields() {
        CostCenter entity = new CostCenter();
        entity.setId(5L);
        entity.setCode("code-value");
        entity.setName("name-value");
        entity.setOwnerEmail("ownerEmail-value");
        entity.setBudget(new java.math.BigDecimal("12.50"));
        entity.setDepartment("department-value");
        entity.setFinanceContact("financeContact-value");
        entity.setBudgetYear(7L);
        entity.setSpentToDate(new java.math.BigDecimal("12.50"));
        entity.setParentCode("parentCode-value");
        entity.setLedgerCode("ledgerCode-value");
        entity.setStatus("status-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        CostCenterDto dto = CostCenterMapper.toDto(entity);
        CostCenter back = CostCenterMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getCode(), back.getCode());
    }

    @Test
    void nullStaysNull() {
        assertNull(CostCenterMapper.toDto(null));
        assertNull(CostCenterMapper.toEntity(null));
    }
}
