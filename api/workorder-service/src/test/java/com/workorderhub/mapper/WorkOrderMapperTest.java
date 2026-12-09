package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.WorkOrder;
import com.workorderhub.dto.WorkOrderDto;
import org.junit.jupiter.api.Test;

class WorkOrderMapperTest {

    @Test
    void roundTripKeepsFields() {
        WorkOrder entity = new WorkOrder();
        entity.setId(5L);
        entity.setOrderNumber("orderNumber-value");
        entity.setSiteId(7L);
        entity.setAssetId(7L);
        entity.setRequesterEmail("requesterEmail-value");
        entity.setCategory("category-value");
        entity.setPriority("priority-value");
        entity.setStatus("status-value");
        entity.setDescription("description-value");
        entity.setEstimatedCost(new java.math.BigDecimal("12.50"));
        entity.setCurrency("currency-value");
        entity.setCostCenterCode("costCenterCode-value");
        entity.setCreatedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setUpdatedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setDueBy(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setAssignedTechnicianId(7L);
        entity.setTitle("title-value");
        entity.setSubcategory("subcategory-value");
        entity.setLocationInSite("locationInSite-value");
        entity.setContactName("contactName-value");
        entity.setContactPhone("contactPhone-value");
        entity.setPurchaseOrderNumber("purchaseOrderNumber-value");
        entity.setApprovedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setCompletedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setActualCost(new java.math.BigDecimal("12.50"));
        entity.setLabourHours(new java.math.BigDecimal("12.50"));
        entity.setPartsCost(new java.math.BigDecimal("12.50"));
        entity.setFirstResponseAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setSlaBreached("slaBreached-value");
        entity.setSource("source-value");
        entity.setParentWorkOrderId(7L);
        entity.setRecurrenceRule("recurrenceRule-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        WorkOrderDto dto = WorkOrderMapper.toDto(entity);
        WorkOrder back = WorkOrderMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getOrderNumber(), back.getOrderNumber());
    }

    @Test
    void nullStaysNull() {
        assertNull(WorkOrderMapper.toDto(null));
        assertNull(WorkOrderMapper.toEntity(null));
    }
}
