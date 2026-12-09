package com.workorderhub.mapper;

import com.workorderhub.domain.WorkOrderTask;
import com.workorderhub.dto.WorkOrderTaskDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies WorkOrderTask fields between the entity and its DTO.
 */
public final class WorkOrderTaskMapper {

    private WorkOrderTaskMapper() {
    }

    public static WorkOrderTaskDto toDto(WorkOrderTask entity) {
        if (entity == null) {
            return null;
        }
        WorkOrderTaskDto dto = new WorkOrderTaskDto();
        dto.setId(entity.getId());
        dto.setWorkOrderId(entity.getWorkOrderId());
        dto.setSequenceNo(entity.getSequenceNo());
        dto.setTitle(entity.getTitle());
        dto.setStatus(entity.getStatus());
        dto.setPlannedMinutes(entity.getPlannedMinutes());
        dto.setCompletedAt(entity.getCompletedAt());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static WorkOrderTask toEntity(WorkOrderTaskDto dto) {
        if (dto == null) {
            return null;
        }
        WorkOrderTask entity = new WorkOrderTask();
        entity.setId(dto.getId());
        entity.setWorkOrderId(dto.getWorkOrderId());
        entity.setSequenceNo(dto.getSequenceNo());
        entity.setTitle(dto.getTitle());
        entity.setStatus(dto.getStatus());
        entity.setPlannedMinutes(dto.getPlannedMinutes());
        entity.setCompletedAt(dto.getCompletedAt());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<WorkOrderTaskDto> toDtos(List<WorkOrderTask> entities) {
        List<WorkOrderTaskDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (WorkOrderTask entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
