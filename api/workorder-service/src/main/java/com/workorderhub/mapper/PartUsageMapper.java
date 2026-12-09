package com.workorderhub.mapper;

import com.workorderhub.domain.PartUsage;
import com.workorderhub.dto.PartUsageDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies PartUsage fields between the entity and its DTO.
 */
public final class PartUsageMapper {

    private PartUsageMapper() {
    }

    public static PartUsageDto toDto(PartUsage entity) {
        if (entity == null) {
            return null;
        }
        PartUsageDto dto = new PartUsageDto();
        dto.setId(entity.getId());
        dto.setWorkOrderId(entity.getWorkOrderId());
        dto.setPartSku(entity.getPartSku());
        dto.setQuantity(entity.getQuantity());
        dto.setUnitPrice(entity.getUnitPrice());
        dto.setDescription(entity.getDescription());
        dto.setWarehouse(entity.getWarehouse());
        dto.setReservationRef(entity.getReservationRef());
        dto.setFittedBy(entity.getFittedBy());
        dto.setFittedAt(entity.getFittedAt());
        dto.setReturnedQuantity(entity.getReturnedQuantity());
        dto.setCostPrice(entity.getCostPrice());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static PartUsage toEntity(PartUsageDto dto) {
        if (dto == null) {
            return null;
        }
        PartUsage entity = new PartUsage();
        entity.setId(dto.getId());
        entity.setWorkOrderId(dto.getWorkOrderId());
        entity.setPartSku(dto.getPartSku());
        entity.setQuantity(dto.getQuantity());
        entity.setUnitPrice(dto.getUnitPrice());
        entity.setDescription(dto.getDescription());
        entity.setWarehouse(dto.getWarehouse());
        entity.setReservationRef(dto.getReservationRef());
        entity.setFittedBy(dto.getFittedBy());
        entity.setFittedAt(dto.getFittedAt());
        entity.setReturnedQuantity(dto.getReturnedQuantity());
        entity.setCostPrice(dto.getCostPrice());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<PartUsageDto> toDtos(List<PartUsage> entities) {
        List<PartUsageDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (PartUsage entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
