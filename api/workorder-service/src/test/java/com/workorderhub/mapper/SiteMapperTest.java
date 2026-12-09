package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Site;
import com.workorderhub.dto.SiteDto;
import org.junit.jupiter.api.Test;

class SiteMapperTest {

    @Test
    void roundTripKeepsFields() {
        Site entity = new Site();
        entity.setId(5L);
        entity.setCustomerId(7L);
        entity.setName("name-value");
        entity.setAddressLine("addressLine-value");
        entity.setCity("city-value");
        entity.setPostcode("postcode-value");
        entity.setSiteManager("siteManager-value");
        entity.setActive(true);
        entity.setCreatedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setAddressLine2("addressLine2-value");
        entity.setCounty("county-value");
        entity.setCountry("country-value");
        entity.setLatitude(new java.math.BigDecimal("12.50"));
        entity.setLongitude(new java.math.BigDecimal("12.50"));
        entity.setFloorArea(new java.math.BigDecimal("12.50"));
        entity.setBuildingType("buildingType-value");
        entity.setOpeningHours("openingHours-value");
        entity.setAccessNotes("accessNotes-value");
        entity.setKeyHolder("keyHolder-value");
        entity.setKeyHolderPhone("keyHolderPhone-value");
        entity.setRegion("region-value");
        entity.setCostCenterCode("costCenterCode-value");
        entity.setListedBuilding("listedBuilding-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        SiteDto dto = SiteMapper.toDto(entity);
        Site back = SiteMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getCustomerId(), back.getCustomerId());
    }

    @Test
    void nullStaysNull() {
        assertNull(SiteMapper.toDto(null));
        assertNull(SiteMapper.toEntity(null));
    }
}
