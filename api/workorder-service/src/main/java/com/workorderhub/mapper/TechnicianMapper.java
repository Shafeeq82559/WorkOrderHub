package com.workorderhub.mapper;

import com.workorderhub.domain.Technician;
import com.workorderhub.dto.TechnicianDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Technician fields between the entity and its DTO.
 */
public final class TechnicianMapper {

    private TechnicianMapper() {
    }

    public static TechnicianDto toDto(Technician entity) {
        if (entity == null) {
            return null;
        }
        TechnicianDto dto = new TechnicianDto();
        dto.setId(entity.getId());
        dto.setFullName(entity.getFullName());
        dto.setEmail(entity.getEmail());
        dto.setCrewId(entity.getCrewId());
        dto.setHourlyRate(entity.getHourlyRate());
        dto.setHomeRegion(entity.getHomeRegion());
        dto.setActive(entity.isActive());
        dto.setPhone(entity.getPhone());
        dto.setMobile(entity.getMobile());
        dto.setEmployeeNumber(entity.getEmployeeNumber());
        dto.setStartDate(entity.getStartDate());
        dto.setVanRegistration(entity.getVanRegistration());
        dto.setDrivingLicenceChecked(entity.getDrivingLicenceChecked());
        dto.setSupervisorEmail(entity.getSupervisorEmail());
        dto.setContractType(entity.getContractType());
        dto.setPayrollRef(entity.getPayrollRef());
        dto.setEmergencyContact(entity.getEmergencyContact());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Technician toEntity(TechnicianDto dto) {
        if (dto == null) {
            return null;
        }
        Technician entity = new Technician();
        entity.setId(dto.getId());
        entity.setFullName(dto.getFullName());
        entity.setEmail(dto.getEmail());
        entity.setCrewId(dto.getCrewId());
        entity.setHourlyRate(dto.getHourlyRate());
        entity.setHomeRegion(dto.getHomeRegion());
        entity.setActive(dto.isActive());
        entity.setPhone(dto.getPhone());
        entity.setMobile(dto.getMobile());
        entity.setEmployeeNumber(dto.getEmployeeNumber());
        entity.setStartDate(dto.getStartDate());
        entity.setVanRegistration(dto.getVanRegistration());
        entity.setDrivingLicenceChecked(dto.getDrivingLicenceChecked());
        entity.setSupervisorEmail(dto.getSupervisorEmail());
        entity.setContractType(dto.getContractType());
        entity.setPayrollRef(dto.getPayrollRef());
        entity.setEmergencyContact(dto.getEmergencyContact());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<TechnicianDto> toDtos(List<Technician> entities) {
        List<TechnicianDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Technician entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
