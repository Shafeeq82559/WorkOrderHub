package com.workorderhub.mapper;

import com.workorderhub.domain.Approval;
import com.workorderhub.dto.ApprovalDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Approval fields between the entity and its DTO.
 */
public final class ApprovalMapper {

    private ApprovalMapper() {
    }

    public static ApprovalDto toDto(Approval entity) {
        if (entity == null) {
            return null;
        }
        ApprovalDto dto = new ApprovalDto();
        dto.setId(entity.getId());
        dto.setWorkOrderId(entity.getWorkOrderId());
        dto.setApprovalLevel(entity.getApprovalLevel());
        dto.setApproverEmail(entity.getApproverEmail());
        dto.setDecision(entity.getDecision());
        dto.setReason(entity.getReason());
        dto.setRequestedAt(entity.getRequestedAt());
        dto.setDecidedAt(entity.getDecidedAt());
        dto.setDelegatedFrom(entity.getDelegatedFrom());
        dto.setDueBy(entity.getDueBy());
        dto.setReminderSentAt(entity.getReminderSentAt());
        dto.setEscalatedTo(entity.getEscalatedTo());
        dto.setChannel(entity.getChannel());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Approval toEntity(ApprovalDto dto) {
        if (dto == null) {
            return null;
        }
        Approval entity = new Approval();
        entity.setId(dto.getId());
        entity.setWorkOrderId(dto.getWorkOrderId());
        entity.setApprovalLevel(dto.getApprovalLevel());
        entity.setApproverEmail(dto.getApproverEmail());
        entity.setDecision(dto.getDecision());
        entity.setReason(dto.getReason());
        entity.setRequestedAt(dto.getRequestedAt());
        entity.setDecidedAt(dto.getDecidedAt());
        entity.setDelegatedFrom(dto.getDelegatedFrom());
        entity.setDueBy(dto.getDueBy());
        entity.setReminderSentAt(dto.getReminderSentAt());
        entity.setEscalatedTo(dto.getEscalatedTo());
        entity.setChannel(dto.getChannel());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<ApprovalDto> toDtos(List<Approval> entities) {
        List<ApprovalDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Approval entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
