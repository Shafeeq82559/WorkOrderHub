package com.workorderhub.mapper;

import com.workorderhub.domain.Site;
import com.workorderhub.dto.SiteDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Site fields between the entity and its DTO.
 */
public final class SiteMapper {

    private SiteMapper() {
    }

    public static SiteDto toDto(Site entity) {
        if (entity == null) {
            return null;
        }
        SiteDto dto = new SiteDto();
        dto.setId(entity.getId());
        dto.setCustomerId(entity.getCustomerId());
        dto.setName(entity.getName());
        dto.setAddressLine(entity.getAddressLine());
        dto.setCity(entity.getCity());
        dto.setPostcode(entity.getPostcode());
        dto.setSiteManager(entity.getSiteManager());
        dto.setActive(entity.isActive());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setAddressLine2(entity.getAddressLine2());
        dto.setCounty(entity.getCounty());
        dto.setCountry(entity.getCountry());
        dto.setLatitude(entity.getLatitude());
        dto.setLongitude(entity.getLongitude());
        dto.setFloorArea(entity.getFloorArea());
        dto.setBuildingType(entity.getBuildingType());
        dto.setOpeningHours(entity.getOpeningHours());
        dto.setAccessNotes(entity.getAccessNotes());
        dto.setKeyHolder(entity.getKeyHolder());
        dto.setKeyHolderPhone(entity.getKeyHolderPhone());
        dto.setRegion(entity.getRegion());
        dto.setCostCenterCode(entity.getCostCenterCode());
        dto.setListedBuilding(entity.getListedBuilding());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Site toEntity(SiteDto dto) {
        if (dto == null) {
            return null;
        }
        Site entity = new Site();
        entity.setId(dto.getId());
        entity.setCustomerId(dto.getCustomerId());
        entity.setName(dto.getName());
        entity.setAddressLine(dto.getAddressLine());
        entity.setCity(dto.getCity());
        entity.setPostcode(dto.getPostcode());
        entity.setSiteManager(dto.getSiteManager());
        entity.setActive(dto.isActive());
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setAddressLine2(dto.getAddressLine2());
        entity.setCounty(dto.getCounty());
        entity.setCountry(dto.getCountry());
        entity.setLatitude(dto.getLatitude());
        entity.setLongitude(dto.getLongitude());
        entity.setFloorArea(dto.getFloorArea());
        entity.setBuildingType(dto.getBuildingType());
        entity.setOpeningHours(dto.getOpeningHours());
        entity.setAccessNotes(dto.getAccessNotes());
        entity.setKeyHolder(dto.getKeyHolder());
        entity.setKeyHolderPhone(dto.getKeyHolderPhone());
        entity.setRegion(dto.getRegion());
        entity.setCostCenterCode(dto.getCostCenterCode());
        entity.setListedBuilding(dto.getListedBuilding());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<SiteDto> toDtos(List<Site> entities) {
        List<SiteDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Site entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
