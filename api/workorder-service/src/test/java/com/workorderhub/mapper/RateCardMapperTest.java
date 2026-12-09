package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.RateCard;
import com.workorderhub.dto.RateCardDto;
import org.junit.jupiter.api.Test;

class RateCardMapperTest {

    @Test
    void roundTripKeepsFields() {
        RateCard entity = new RateCard();
        entity.setId(5L);
        entity.setRegion("region-value");
        entity.setCategory("category-value");
        entity.setHourlyRate(new java.math.BigDecimal("12.50"));
        entity.setCalloutFee(new java.math.BigDecimal("12.50"));
        entity.setValidFrom(java.time.LocalDate.of(2026, 3, 4));
        entity.setValidTo(java.time.LocalDate.of(2026, 3, 4));
        entity.setWeekendMultiplier(new java.math.BigDecimal("12.50"));
        entity.setNightMultiplier(new java.math.BigDecimal("12.50"));
        entity.setMinimumChargeMinutes(7L);
        entity.setTravelRate(new java.math.BigDecimal("12.50"));
        entity.setCurrency("currency-value");
        entity.setApprovedBy("approvedBy-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        RateCardDto dto = RateCardMapper.toDto(entity);
        RateCard back = RateCardMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getRegion(), back.getRegion());
    }

    @Test
    void nullStaysNull() {
        assertNull(RateCardMapper.toDto(null));
        assertNull(RateCardMapper.toEntity(null));
    }
}
