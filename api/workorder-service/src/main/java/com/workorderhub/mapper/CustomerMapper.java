package com.workorderhub.mapper;

import com.workorderhub.domain.Customer;
import com.workorderhub.dto.CustomerDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Customer fields between the entity and its DTO.
 */
public final class CustomerMapper {

    private CustomerMapper() {
    }

    public static CustomerDto toDto(Customer entity) {
        if (entity == null) {
            return null;
        }
        CustomerDto dto = new CustomerDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setAccountCode(entity.getAccountCode());
        dto.setRegion(entity.getRegion());
        dto.setActive(entity.isActive());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setLegalName(entity.getLegalName());
        dto.setVatNumber(entity.getVatNumber());
        dto.setBillingEmail(entity.getBillingEmail());
        dto.setBillingAddress(entity.getBillingAddress());
        dto.setPaymentTermsDays(entity.getPaymentTermsDays());
        dto.setCreditLimit(entity.getCreditLimit());
        dto.setAccountManager(entity.getAccountManager());
        dto.setSector(entity.getSector());
        dto.setContractStart(entity.getContractStart());
        dto.setContractEnd(entity.getContractEnd());
        dto.setSlaTier(entity.getSlaTier());
        dto.setPurchaseOrderRequired(entity.getPurchaseOrderRequired());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Customer toEntity(CustomerDto dto) {
        if (dto == null) {
            return null;
        }
        Customer entity = new Customer();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setAccountCode(dto.getAccountCode());
        entity.setRegion(dto.getRegion());
        entity.setActive(dto.isActive());
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setLegalName(dto.getLegalName());
        entity.setVatNumber(dto.getVatNumber());
        entity.setBillingEmail(dto.getBillingEmail());
        entity.setBillingAddress(dto.getBillingAddress());
        entity.setPaymentTermsDays(dto.getPaymentTermsDays());
        entity.setCreditLimit(dto.getCreditLimit());
        entity.setAccountManager(dto.getAccountManager());
        entity.setSector(dto.getSector());
        entity.setContractStart(dto.getContractStart());
        entity.setContractEnd(dto.getContractEnd());
        entity.setSlaTier(dto.getSlaTier());
        entity.setPurchaseOrderRequired(dto.getPurchaseOrderRequired());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<CustomerDto> toDtos(List<Customer> entities) {
        List<CustomerDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Customer entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
