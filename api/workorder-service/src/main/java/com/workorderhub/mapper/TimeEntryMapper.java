package com.workorderhub.mapper;

import com.workorderhub.domain.TimeEntry;
import com.workorderhub.dto.TimeEntryDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies TimeEntry fields between the entity and its DTO.
 */
public final class TimeEntryMapper {

    private TimeEntryMapper() {
    }

    public static TimeEntryDto toDto(TimeEntry entity) {
        if (entity == null) {
            return null;
        }
        TimeEntryDto dto = new TimeEntryDto();
        dto.setId(entity.getId());
        dto.setWorkOrderId(entity.getWorkOrderId());
        dto.setTechnicianId(entity.getTechnicianId());
        dto.setWorkDate(entity.getWorkDate());
        dto.setHours(entity.getHours());
        dto.setNotes(entity.getNotes());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setTravelMinutes(entity.getTravelMinutes());
        dto.setEntryType(entity.getEntryType());
        dto.setApprovedBy(entity.getApprovedBy());
        dto.setApprovedAt(entity.getApprovedAt());
        dto.setMileage(entity.getMileage());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static TimeEntry toEntity(TimeEntryDto dto) {
        if (dto == null) {
            return null;
        }
        TimeEntry entity = new TimeEntry();
        entity.setId(dto.getId());
        entity.setWorkOrderId(dto.getWorkOrderId());
        entity.setTechnicianId(dto.getTechnicianId());
        entity.setWorkDate(dto.getWorkDate());
        entity.setHours(dto.getHours());
        entity.setNotes(dto.getNotes());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setTravelMinutes(dto.getTravelMinutes());
        entity.setEntryType(dto.getEntryType());
        entity.setApprovedBy(dto.getApprovedBy());
        entity.setApprovedAt(dto.getApprovedAt());
        entity.setMileage(dto.getMileage());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<TimeEntryDto> toDtos(List<TimeEntry> entities) {
        List<TimeEntryDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (TimeEntry entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
