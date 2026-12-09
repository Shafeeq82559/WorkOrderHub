package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.TimeEntry;
import com.workorderhub.dto.TimeEntryDto;
import org.junit.jupiter.api.Test;

class TimeEntryMapperTest {

    @Test
    void roundTripKeepsFields() {
        TimeEntry entity = new TimeEntry();
        entity.setId(5L);
        entity.setWorkOrderId(7L);
        entity.setTechnicianId(7L);
        entity.setWorkDate(java.time.LocalDate.of(2026, 3, 4));
        entity.setHours(new java.math.BigDecimal("12.50"));
        entity.setNotes("notes-value");
        entity.setStartTime(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setEndTime(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setTravelMinutes(7L);
        entity.setEntryType("entryType-value");
        entity.setApprovedBy("approvedBy-value");
        entity.setApprovedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setMileage(new java.math.BigDecimal("12.50"));
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        TimeEntryDto dto = TimeEntryMapper.toDto(entity);
        TimeEntry back = TimeEntryMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getWorkOrderId(), back.getWorkOrderId());
    }

    @Test
    void nullStaysNull() {
        assertNull(TimeEntryMapper.toDto(null));
        assertNull(TimeEntryMapper.toEntity(null));
    }
}
