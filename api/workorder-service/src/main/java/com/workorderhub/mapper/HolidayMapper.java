package com.workorderhub.mapper;

import com.workorderhub.domain.Holiday;
import com.workorderhub.dto.HolidayDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Holiday fields between the entity and its DTO.
 */
public final class HolidayMapper {

    private HolidayMapper() {
    }

    public static HolidayDto toDto(Holiday entity) {
        if (entity == null) {
            return null;
        }
        HolidayDto dto = new HolidayDto();
        dto.setId(entity.getId());
        dto.setRegion(entity.getRegion());
        dto.setHolidayDate(entity.getHolidayDate());
        dto.setName(entity.getName());
        dto.setHalfDay(entity.getHalfDay());
        dto.setSource(entity.getSource());
        dto.setObservedDate(entity.getObservedDate());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Holiday toEntity(HolidayDto dto) {
        if (dto == null) {
            return null;
        }
        Holiday entity = new Holiday();
        entity.setId(dto.getId());
        entity.setRegion(dto.getRegion());
        entity.setHolidayDate(dto.getHolidayDate());
        entity.setName(dto.getName());
        entity.setHalfDay(dto.getHalfDay());
        entity.setSource(dto.getSource());
        entity.setObservedDate(dto.getObservedDate());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<HolidayDto> toDtos(List<Holiday> entities) {
        List<HolidayDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Holiday entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
