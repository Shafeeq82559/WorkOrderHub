package com.workorderhub.mapper;

import com.workorderhub.domain.AuditEvent;
import com.workorderhub.dto.AuditEventDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies AuditEvent fields between the entity and its DTO.
 */
public final class AuditEventMapper {

    private AuditEventMapper() {
    }

    public static AuditEventDto toDto(AuditEvent entity) {
        if (entity == null) {
            return null;
        }
        AuditEventDto dto = new AuditEventDto();
        dto.setId(entity.getId());
        dto.setEntityType(entity.getEntityType());
        dto.setEntityId(entity.getEntityId());
        dto.setAction(entity.getAction());
        dto.setActor(entity.getActor());
        dto.setDetail(entity.getDetail());
        dto.setOccurredAt(entity.getOccurredAt());
        dto.setIpAddress(entity.getIpAddress());
        dto.setUserAgent(entity.getUserAgent());
        dto.setCorrelationId(entity.getCorrelationId());
        dto.setPreviousValue(entity.getPreviousValue());
        dto.setNewValue(entity.getNewValue());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static AuditEvent toEntity(AuditEventDto dto) {
        if (dto == null) {
            return null;
        }
        AuditEvent entity = new AuditEvent();
        entity.setId(dto.getId());
        entity.setEntityType(dto.getEntityType());
        entity.setEntityId(dto.getEntityId());
        entity.setAction(dto.getAction());
        entity.setActor(dto.getActor());
        entity.setDetail(dto.getDetail());
        entity.setOccurredAt(dto.getOccurredAt());
        entity.setIpAddress(dto.getIpAddress());
        entity.setUserAgent(dto.getUserAgent());
        entity.setCorrelationId(dto.getCorrelationId());
        entity.setPreviousValue(dto.getPreviousValue());
        entity.setNewValue(dto.getNewValue());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<AuditEventDto> toDtos(List<AuditEvent> entities) {
        List<AuditEventDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (AuditEvent entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
