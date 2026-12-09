package com.workorderhub.mapper;

import com.workorderhub.domain.WorkOrder;
import com.workorderhub.dto.WorkOrderDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies WorkOrder fields between the entity and its DTO.
 */
public final class WorkOrderMapper {

    private WorkOrderMapper() {
    }

    public static WorkOrderDto toDto(WorkOrder entity) {
        if (entity == null) {
            return null;
        }
        WorkOrderDto dto = new WorkOrderDto();
        dto.setId(entity.getId());
        dto.setOrderNumber(entity.getOrderNumber());
        dto.setSiteId(entity.getSiteId());
        dto.setAssetId(entity.getAssetId());
        dto.setRequesterEmail(entity.getRequesterEmail());
        dto.setCategory(entity.getCategory());
        dto.setPriority(entity.getPriority());
        dto.setStatus(entity.getStatus());
        dto.setDescription(entity.getDescription());
        dto.setEstimatedCost(entity.getEstimatedCost());
        dto.setCurrency(entity.getCurrency());
        dto.setCostCenterCode(entity.getCostCenterCode());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        dto.setDueBy(entity.getDueBy());
        dto.setAssignedTechnicianId(entity.getAssignedTechnicianId());
        dto.setTitle(entity.getTitle());
        dto.setSubcategory(entity.getSubcategory());
        dto.setLocationInSite(entity.getLocationInSite());
        dto.setContactName(entity.getContactName());
        dto.setContactPhone(entity.getContactPhone());
        dto.setPurchaseOrderNumber(entity.getPurchaseOrderNumber());
        dto.setApprovedAt(entity.getApprovedAt());
        dto.setCompletedAt(entity.getCompletedAt());
        dto.setActualCost(entity.getActualCost());
        dto.setLabourHours(entity.getLabourHours());
        dto.setPartsCost(entity.getPartsCost());
        dto.setFirstResponseAt(entity.getFirstResponseAt());
        dto.setSlaBreached(entity.getSlaBreached());
        dto.setSource(entity.getSource());
        dto.setParentWorkOrderId(entity.getParentWorkOrderId());
        dto.setRecurrenceRule(entity.getRecurrenceRule());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static WorkOrder toEntity(WorkOrderDto dto) {
        if (dto == null) {
            return null;
        }
        WorkOrder entity = new WorkOrder();
        entity.setId(dto.getId());
        entity.setOrderNumber(dto.getOrderNumber());
        entity.setSiteId(dto.getSiteId());
        entity.setAssetId(dto.getAssetId());
        entity.setRequesterEmail(dto.getRequesterEmail());
        entity.setCategory(dto.getCategory());
        entity.setPriority(dto.getPriority());
        entity.setStatus(dto.getStatus());
        entity.setDescription(dto.getDescription());
        entity.setEstimatedCost(dto.getEstimatedCost());
        entity.setCurrency(dto.getCurrency());
        entity.setCostCenterCode(dto.getCostCenterCode());
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setUpdatedAt(dto.getUpdatedAt());
        entity.setDueBy(dto.getDueBy());
        entity.setAssignedTechnicianId(dto.getAssignedTechnicianId());
        entity.setTitle(dto.getTitle());
        entity.setSubcategory(dto.getSubcategory());
        entity.setLocationInSite(dto.getLocationInSite());
        entity.setContactName(dto.getContactName());
        entity.setContactPhone(dto.getContactPhone());
        entity.setPurchaseOrderNumber(dto.getPurchaseOrderNumber());
        entity.setApprovedAt(dto.getApprovedAt());
        entity.setCompletedAt(dto.getCompletedAt());
        entity.setActualCost(dto.getActualCost());
        entity.setLabourHours(dto.getLabourHours());
        entity.setPartsCost(dto.getPartsCost());
        entity.setFirstResponseAt(dto.getFirstResponseAt());
        entity.setSlaBreached(dto.getSlaBreached());
        entity.setSource(dto.getSource());
        entity.setParentWorkOrderId(dto.getParentWorkOrderId());
        entity.setRecurrenceRule(dto.getRecurrenceRule());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<WorkOrderDto> toDtos(List<WorkOrder> entities) {
        List<WorkOrderDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (WorkOrder entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
