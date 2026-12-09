package com.workorderhub.mapper;

import com.workorderhub.domain.Notification;
import com.workorderhub.dto.NotificationDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Notification fields between the entity and its DTO.
 */
public final class NotificationMapper {

    private NotificationMapper() {
    }

    public static NotificationDto toDto(Notification entity) {
        if (entity == null) {
            return null;
        }
        NotificationDto dto = new NotificationDto();
        dto.setId(entity.getId());
        dto.setRecipientEmail(entity.getRecipientEmail());
        dto.setChannel(entity.getChannel());
        dto.setSubject(entity.getSubject());
        dto.setBody(entity.getBody());
        dto.setStatus(entity.getStatus());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setSentAt(entity.getSentAt());
        dto.setTemplateCode(entity.getTemplateCode());
        dto.setAttempts(entity.getAttempts());
        dto.setLastError(entity.getLastError());
        dto.setRelatedEntityType(entity.getRelatedEntityType());
        dto.setRelatedEntityId(entity.getRelatedEntityId());
        dto.setPriority(entity.getPriority());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Notification toEntity(NotificationDto dto) {
        if (dto == null) {
            return null;
        }
        Notification entity = new Notification();
        entity.setId(dto.getId());
        entity.setRecipientEmail(dto.getRecipientEmail());
        entity.setChannel(dto.getChannel());
        entity.setSubject(dto.getSubject());
        entity.setBody(dto.getBody());
        entity.setStatus(dto.getStatus());
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setSentAt(dto.getSentAt());
        entity.setTemplateCode(dto.getTemplateCode());
        entity.setAttempts(dto.getAttempts());
        entity.setLastError(dto.getLastError());
        entity.setRelatedEntityType(dto.getRelatedEntityType());
        entity.setRelatedEntityId(dto.getRelatedEntityId());
        entity.setPriority(dto.getPriority());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<NotificationDto> toDtos(List<Notification> entities) {
        List<NotificationDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Notification entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
