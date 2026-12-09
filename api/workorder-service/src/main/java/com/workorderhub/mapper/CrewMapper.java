package com.workorderhub.mapper;

import com.workorderhub.domain.Crew;
import com.workorderhub.dto.CrewDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Crew fields between the entity and its DTO.
 */
public final class CrewMapper {

    private CrewMapper() {
    }

    public static CrewDto toDto(Crew entity) {
        if (entity == null) {
            return null;
        }
        CrewDto dto = new CrewDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setSupervisorEmail(entity.getSupervisorEmail());
        dto.setRegion(entity.getRegion());
        dto.setDepotCode(entity.getDepotCode());
        dto.setVanCount(entity.getVanCount());
        dto.setShiftPattern(entity.getShiftPattern());
        dto.setOnCallRota(entity.getOnCallRota());
        dto.setCostCenterCode(entity.getCostCenterCode());
        dto.setCreatedOn(entity.getCreatedOn());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Crew toEntity(CrewDto dto) {
        if (dto == null) {
            return null;
        }
        Crew entity = new Crew();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setSupervisorEmail(dto.getSupervisorEmail());
        entity.setRegion(dto.getRegion());
        entity.setDepotCode(dto.getDepotCode());
        entity.setVanCount(dto.getVanCount());
        entity.setShiftPattern(dto.getShiftPattern());
        entity.setOnCallRota(dto.getOnCallRota());
        entity.setCostCenterCode(dto.getCostCenterCode());
        entity.setCreatedOn(dto.getCreatedOn());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<CrewDto> toDtos(List<Crew> entities) {
        List<CrewDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Crew entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
