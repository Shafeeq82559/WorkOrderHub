package com.workorderhub.mapper;

import com.workorderhub.domain.Invoice;
import com.workorderhub.dto.InvoiceDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Invoice fields between the entity and its DTO.
 */
public final class InvoiceMapper {

    private InvoiceMapper() {
    }

    public static InvoiceDto toDto(Invoice entity) {
        if (entity == null) {
            return null;
        }
        InvoiceDto dto = new InvoiceDto();
        dto.setId(entity.getId());
        dto.setWorkOrderId(entity.getWorkOrderId());
        dto.setInvoiceNumber(entity.getInvoiceNumber());
        dto.setStatus(entity.getStatus());
        dto.setLabourTotal(entity.getLabourTotal());
        dto.setPartsTotal(entity.getPartsTotal());
        dto.setTaxTotal(entity.getTaxTotal());
        dto.setGrandTotal(entity.getGrandTotal());
        dto.setCurrency(entity.getCurrency());
        dto.setIssuedOn(entity.getIssuedOn());
        dto.setCostCenterCode(entity.getCostCenterCode());
        dto.setDueOn(entity.getDueOn());
        dto.setPaidOn(entity.getPaidOn());
        dto.setPaidAmount(entity.getPaidAmount());
        dto.setPaymentMethod(entity.getPaymentMethod());
        dto.setPaymentReference(entity.getPaymentReference());
        dto.setCustomerId(entity.getCustomerId());
        dto.setBillingEmail(entity.getBillingEmail());
        dto.setPurchaseOrderNumber(entity.getPurchaseOrderNumber());
        dto.setCreditNoteRef(entity.getCreditNoteRef());
        dto.setExportedAt(entity.getExportedAt());
        dto.setLedgerCode(entity.getLedgerCode());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Invoice toEntity(InvoiceDto dto) {
        if (dto == null) {
            return null;
        }
        Invoice entity = new Invoice();
        entity.setId(dto.getId());
        entity.setWorkOrderId(dto.getWorkOrderId());
        entity.setInvoiceNumber(dto.getInvoiceNumber());
        entity.setStatus(dto.getStatus());
        entity.setLabourTotal(dto.getLabourTotal());
        entity.setPartsTotal(dto.getPartsTotal());
        entity.setTaxTotal(dto.getTaxTotal());
        entity.setGrandTotal(dto.getGrandTotal());
        entity.setCurrency(dto.getCurrency());
        entity.setIssuedOn(dto.getIssuedOn());
        entity.setCostCenterCode(dto.getCostCenterCode());
        entity.setDueOn(dto.getDueOn());
        entity.setPaidOn(dto.getPaidOn());
        entity.setPaidAmount(dto.getPaidAmount());
        entity.setPaymentMethod(dto.getPaymentMethod());
        entity.setPaymentReference(dto.getPaymentReference());
        entity.setCustomerId(dto.getCustomerId());
        entity.setBillingEmail(dto.getBillingEmail());
        entity.setPurchaseOrderNumber(dto.getPurchaseOrderNumber());
        entity.setCreditNoteRef(dto.getCreditNoteRef());
        entity.setExportedAt(dto.getExportedAt());
        entity.setLedgerCode(dto.getLedgerCode());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<InvoiceDto> toDtos(List<Invoice> entities) {
        List<InvoiceDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Invoice entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
