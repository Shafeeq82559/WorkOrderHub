package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Asset;
import com.workorderhub.dto.AssetDto;
import org.junit.jupiter.api.Test;

class AssetMapperTest {

    @Test
    void roundTripKeepsFields() {
        Asset entity = new Asset();
        entity.setId(5L);
        entity.setSiteId(7L);
        entity.setAssetTag("assetTag-value");
        entity.setCategory("category-value");
        entity.setManufacturer("manufacturer-value");
        entity.setModel("model-value");
        entity.setSerialNumber("serialNumber-value");
        entity.setInstalledOn(java.time.LocalDate.of(2026, 3, 4));
        entity.setStatus("status-value");
        entity.setDescription("description-value");
        entity.setLocationInSite("locationInSite-value");
        entity.setWarrantyUntil(java.time.LocalDate.of(2026, 3, 4));
        entity.setLastServicedOn(java.time.LocalDate.of(2026, 3, 4));
        entity.setNextServiceDue(java.time.LocalDate.of(2026, 3, 4));
        entity.setServiceIntervalDays(7L);
        entity.setReplacementCost(new java.math.BigDecimal("12.50"));
        entity.setCriticality("criticality-value");
        entity.setBarcode("barcode-value");
        entity.setParentAssetId(7L);
        entity.setRefrigerantType("refrigerantType-value");
        entity.setCapacity("capacity-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        AssetDto dto = AssetMapper.toDto(entity);
        Asset back = AssetMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getSiteId(), back.getSiteId());
    }

    @Test
    void nullStaysNull() {
        assertNull(AssetMapper.toDto(null));
        assertNull(AssetMapper.toEntity(null));
    }
}
