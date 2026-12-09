package com.workorderhub.mapper;

import com.workorderhub.domain.SlaPolicy;
import com.workorderhub.dto.SlaPolicyDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies SlaPolicy fields between the entity and its DTO.
 */
public final class SlaPolicyMapper {

    private SlaPolicyMapper() {
    }

    public static SlaPolicyDto toDto(SlaPolicy entity) {
        if (entity == null) {
            return null;
        }
        SlaPolicyDto dto = new SlaPolicyDto();
        dto.setId(entity.getId());
        dto.setPriority(entity.getPriority());
        dto.setResponseHours(entity.getResponseHours());
        dto.setResolutionHours(entity.getResolutionHours());
        dto.setActive(entity.isActive());
        dto.setName(entity.getName());
        dto.setCategory(entity.getCategory());
        dto.setBusinessHoursOnly(entity.getBusinessHoursOnly());
        dto.setEscalationEmail(entity.getEscalationEmail());
        dto.setWarningPercent(entity.getWarningPercent());
        dto.setValidFrom(entity.getValidFrom());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static SlaPolicy toEntity(SlaPolicyDto dto) {
        if (dto == null) {
            return null;
        }
        SlaPolicy entity = new SlaPolicy();
        entity.setId(dto.getId());
        entity.setPriority(dto.getPriority());
        entity.setResponseHours(dto.getResponseHours());
        entity.setResolutionHours(dto.getResolutionHours());
        entity.setActive(dto.isActive());
        entity.setName(dto.getName());
        entity.setCategory(dto.getCategory());
        entity.setBusinessHoursOnly(dto.getBusinessHoursOnly());
        entity.setEscalationEmail(dto.getEscalationEmail());
        entity.setWarningPercent(dto.getWarningPercent());
        entity.setValidFrom(dto.getValidFrom());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<SlaPolicyDto> toDtos(List<SlaPolicy> entities) {
        List<SlaPolicyDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (SlaPolicy entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
