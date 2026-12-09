package com.workorderhub.mapper;

import com.workorderhub.domain.InvoiceLine;
import com.workorderhub.dto.InvoiceLineDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies InvoiceLine fields between the entity and its DTO.
 */
public final class InvoiceLineMapper {

    private InvoiceLineMapper() {
    }

    public static InvoiceLineDto toDto(InvoiceLine entity) {
        if (entity == null) {
            return null;
        }
        InvoiceLineDto dto = new InvoiceLineDto();
        dto.setId(entity.getId());
        dto.setInvoiceId(entity.getInvoiceId());
        dto.setLineType(entity.getLineType());
        dto.setDescription(entity.getDescription());
        dto.setQuantity(entity.getQuantity());
        dto.setUnitAmount(entity.getUnitAmount());
        dto.setLineTotal(entity.getLineTotal());
        dto.setTaxCode(entity.getTaxCode());
        dto.setTaxAmount(entity.getTaxAmount());
        dto.setLedgerCode(entity.getLedgerCode());
        dto.setSourceRef(entity.getSourceRef());
        dto.setSortOrder(entity.getSortOrder());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static InvoiceLine toEntity(InvoiceLineDto dto) {
        if (dto == null) {
            return null;
        }
        InvoiceLine entity = new InvoiceLine();
        entity.setId(dto.getId());
        entity.setInvoiceId(dto.getInvoiceId());
        entity.setLineType(dto.getLineType());
        entity.setDescription(dto.getDescription());
        entity.setQuantity(dto.getQuantity());
        entity.setUnitAmount(dto.getUnitAmount());
        entity.setLineTotal(dto.getLineTotal());
        entity.setTaxCode(dto.getTaxCode());
        entity.setTaxAmount(dto.getTaxAmount());
        entity.setLedgerCode(dto.getLedgerCode());
        entity.setSourceRef(dto.getSourceRef());
        entity.setSortOrder(dto.getSortOrder());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<InvoiceLineDto> toDtos(List<InvoiceLine> entities) {
        List<InvoiceLineDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (InvoiceLine entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
