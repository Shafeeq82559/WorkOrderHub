package com.workorderhub.mapper;

import com.workorderhub.domain.Skill;
import com.workorderhub.dto.SkillDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies Skill fields between the entity and its DTO.
 */
public final class SkillMapper {

    private SkillMapper() {
    }

    public static SkillDto toDto(Skill entity) {
        if (entity == null) {
            return null;
        }
        SkillDto dto = new SkillDto();
        dto.setId(entity.getId());
        dto.setTechnicianId(entity.getTechnicianId());
        dto.setCode(entity.getCode());
        dto.setSkillLevel(entity.getSkillLevel());
        dto.setCertifiedUntil(entity.getCertifiedUntil());
        dto.setIssuer(entity.getIssuer());
        dto.setCertificateNumber(entity.getCertificateNumber());
        dto.setEvidenceUrl(entity.getEvidenceUrl());
        dto.setVerifiedBy(entity.getVerifiedBy());
        dto.setVerifiedOn(entity.getVerifiedOn());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static Skill toEntity(SkillDto dto) {
        if (dto == null) {
            return null;
        }
        Skill entity = new Skill();
        entity.setId(dto.getId());
        entity.setTechnicianId(dto.getTechnicianId());
        entity.setCode(dto.getCode());
        entity.setSkillLevel(dto.getSkillLevel());
        entity.setCertifiedUntil(dto.getCertifiedUntil());
        entity.setIssuer(dto.getIssuer());
        entity.setCertificateNumber(dto.getCertificateNumber());
        entity.setEvidenceUrl(dto.getEvidenceUrl());
        entity.setVerifiedBy(dto.getVerifiedBy());
        entity.setVerifiedOn(dto.getVerifiedOn());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<SkillDto> toDtos(List<Skill> entities) {
        List<SkillDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (Skill entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
