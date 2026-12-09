package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Holiday;
import com.workorderhub.dto.HolidayDto;
import org.junit.jupiter.api.Test;

class HolidayMapperTest {

    @Test
    void roundTripKeepsFields() {
        Holiday entity = new Holiday();
        entity.setId(5L);
        entity.setRegion("region-value");
        entity.setHolidayDate(java.time.LocalDate.of(2026, 3, 4));
        entity.setName("name-value");
        entity.setHalfDay("halfDay-value");
        entity.setSource("source-value");
        entity.setObservedDate(java.time.LocalDate.of(2026, 3, 4));
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        HolidayDto dto = HolidayMapper.toDto(entity);
        Holiday back = HolidayMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getRegion(), back.getRegion());
    }

    @Test
    void nullStaysNull() {
        assertNull(HolidayMapper.toDto(null));
        assertNull(HolidayMapper.toEntity(null));
    }
}
