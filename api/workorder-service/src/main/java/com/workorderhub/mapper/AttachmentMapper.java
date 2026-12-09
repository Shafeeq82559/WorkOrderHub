package com.workorderhub.mapper;

import com.workorderhub.domain.Attachment;
import com.workorderhub.dto.AttachmentDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Attachment fields between the entity and its DTO.
 */
public final class AttachmentMapper {

    private AttachmentMapper() {
    }

    public static AttachmentDto toDto(Attachment entity) {
        if (entity == null) {
            return null;
        }
        AttachmentDto dto = new AttachmentDto();
        dto.setId(entity.getId());
        dto.setWorkOrderId(entity.getWorkOrderId());
        dto.setFileName(entity.getFileName());
        dto.setContentType(entity.getContentType());
        dto.setSizeBytes(entity.getSizeBytes());
        dto.setStorageKey(entity.getStorageKey());
        dto.setUploadedBy(entity.getUploadedBy());
        dto.setUploadedAt(entity.getUploadedAt());
        dto.setChecksum(entity.getChecksum());
        dto.setScanStatus(entity.getScanStatus());
        dto.setDescription(entity.getDescription());
        dto.setDeletedAt(entity.getDeletedAt());
        dto.setThumbnailKey(entity.getThumbnailKey());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Attachment toEntity(AttachmentDto dto) {
        if (dto == null) {
            return null;
        }
        Attachment entity = new Attachment();
        entity.setId(dto.getId());
        entity.setWorkOrderId(dto.getWorkOrderId());
        entity.setFileName(dto.getFileName());
        entity.setContentType(dto.getContentType());
        entity.setSizeBytes(dto.getSizeBytes());
        entity.setStorageKey(dto.getStorageKey());
        entity.setUploadedBy(dto.getUploadedBy());
        entity.setUploadedAt(dto.getUploadedAt());
        entity.setChecksum(dto.getChecksum());
        entity.setScanStatus(dto.getScanStatus());
        entity.setDescription(dto.getDescription());
        entity.setDeletedAt(dto.getDeletedAt());
        entity.setThumbnailKey(dto.getThumbnailKey());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<AttachmentDto> toDtos(List<Attachment> entities) {
        List<AttachmentDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Attachment entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
