package com.workorderhub.mapper;

import com.workorderhub.domain.Asset;
import com.workorderhub.dto.AssetDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Asset fields between the entity and its DTO.
 */
public final class AssetMapper {

    private AssetMapper() {
    }

    public static AssetDto toDto(Asset entity) {
        if (entity == null) {
            return null;
        }
        AssetDto dto = new AssetDto();
        dto.setId(entity.getId());
        dto.setSiteId(entity.getSiteId());
        dto.setAssetTag(entity.getAssetTag());
        dto.setCategory(entity.getCategory());
        dto.setManufacturer(entity.getManufacturer());
        dto.setModel(entity.getModel());
        dto.setSerialNumber(entity.getSerialNumber());
        dto.setInstalledOn(entity.getInstalledOn());
        dto.setStatus(entity.getStatus());
        dto.setDescription(entity.getDescription());
        dto.setLocationInSite(entity.getLocationInSite());
        dto.setWarrantyUntil(entity.getWarrantyUntil());
        dto.setLastServicedOn(entity.getLastServicedOn());
        dto.setNextServiceDue(entity.getNextServiceDue());
        dto.setServiceIntervalDays(entity.getServiceIntervalDays());
        dto.setReplacementCost(entity.getReplacementCost());
        dto.setCriticality(entity.getCriticality());
        dto.setBarcode(entity.getBarcode());
        dto.setParentAssetId(entity.getParentAssetId());
        dto.setRefrigerantType(entity.getRefrigerantType());
        dto.setCapacity(entity.getCapacity());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Asset toEntity(AssetDto dto) {
        if (dto == null) {
            return null;
        }
        Asset entity = new Asset();
        entity.setId(dto.getId());
        entity.setSiteId(dto.getSiteId());
        entity.setAssetTag(dto.getAssetTag());
        entity.setCategory(dto.getCategory());
        entity.setManufacturer(dto.getManufacturer());
        entity.setModel(dto.getModel());
        entity.setSerialNumber(dto.getSerialNumber());
        entity.setInstalledOn(dto.getInstalledOn());
        entity.setStatus(dto.getStatus());
        entity.setDescription(dto.getDescription());
        entity.setLocationInSite(dto.getLocationInSite());
        entity.setWarrantyUntil(dto.getWarrantyUntil());
        entity.setLastServicedOn(dto.getLastServicedOn());
        entity.setNextServiceDue(dto.getNextServiceDue());
        entity.setServiceIntervalDays(dto.getServiceIntervalDays());
        entity.setReplacementCost(dto.getReplacementCost());
        entity.setCriticality(dto.getCriticality());
        entity.setBarcode(dto.getBarcode());
        entity.setParentAssetId(dto.getParentAssetId());
        entity.setRefrigerantType(dto.getRefrigerantType());
        entity.setCapacity(dto.getCapacity());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<AssetDto> toDtos(List<Asset> entities) {
        List<AssetDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Asset entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
