package com.workorderhub.mapper;

import com.workorderhub.domain.ApprovalStep;
import com.workorderhub.dto.ApprovalStepDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies ApprovalStep fields between the entity and its DTO.
 */
public final class ApprovalStepMapper {

    private ApprovalStepMapper() {
    }

    public static ApprovalStepDto toDto(ApprovalStep entity) {
        if (entity == null) {
            return null;
        }
        ApprovalStepDto dto = new ApprovalStepDto();
        dto.setId(entity.getId());
        dto.setApprovalId(entity.getApprovalId());
        dto.setStepNo(entity.getStepNo());
        dto.setRoleName(entity.getRoleName());
        dto.setStatus(entity.getStatus());
        dto.setApproverEmail(entity.getApproverEmail());
        dto.setDecidedAt(entity.getDecidedAt());
        dto.setComment(entity.getComment());
        dto.setDueBy(entity.getDueBy());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static ApprovalStep toEntity(ApprovalStepDto dto) {
        if (dto == null) {
            return null;
        }
        ApprovalStep entity = new ApprovalStep();
        entity.setId(dto.getId());
        entity.setApprovalId(dto.getApprovalId());
        entity.setStepNo(dto.getStepNo());
        entity.setRoleName(dto.getRoleName());
        entity.setStatus(dto.getStatus());
        entity.setApproverEmail(dto.getApproverEmail());
        entity.setDecidedAt(dto.getDecidedAt());
        entity.setComment(dto.getComment());
        entity.setDueBy(dto.getDueBy());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<ApprovalStepDto> toDtos(List<ApprovalStep> entities) {
        List<ApprovalStepDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (ApprovalStep entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
