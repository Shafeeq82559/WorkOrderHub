package com.workorderhub.mapper;

import com.workorderhub.domain.CostCenter;
import com.workorderhub.dto.CostCenterDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies CostCenter fields between the entity and its DTO.
 */
public final class CostCenterMapper {

    private CostCenterMapper() {
    }

    public static CostCenterDto toDto(CostCenter entity) {
        if (entity == null) {
            return null;
        }
        CostCenterDto dto = new CostCenterDto();
        dto.setId(entity.getId());
        dto.setCode(entity.getCode());
        dto.setName(entity.getName());
        dto.setOwnerEmail(entity.getOwnerEmail());
        dto.setBudget(entity.getBudget());
        dto.setDepartment(entity.getDepartment());
        dto.setFinanceContact(entity.getFinanceContact());
        dto.setBudgetYear(entity.getBudgetYear());
        dto.setSpentToDate(entity.getSpentToDate());
        dto.setParentCode(entity.getParentCode());
        dto.setLedgerCode(entity.getLedgerCode());
        dto.setStatus(entity.getStatus());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static CostCenter toEntity(CostCenterDto dto) {
        if (dto == null) {
            return null;
        }
        CostCenter entity = new CostCenter();
        entity.setId(dto.getId());
        entity.setCode(dto.getCode());
        entity.setName(dto.getName());
        entity.setOwnerEmail(dto.getOwnerEmail());
        entity.setBudget(dto.getBudget());
        entity.setDepartment(dto.getDepartment());
        entity.setFinanceContact(dto.getFinanceContact());
        entity.setBudgetYear(dto.getBudgetYear());
        entity.setSpentToDate(dto.getSpentToDate());
        entity.setParentCode(dto.getParentCode());
        entity.setLedgerCode(dto.getLedgerCode());
        entity.setStatus(dto.getStatus());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<CostCenterDto> toDtos(List<CostCenter> entities) {
        List<CostCenterDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (CostCenter entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
