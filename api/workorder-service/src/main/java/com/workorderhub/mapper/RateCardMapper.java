package com.workorderhub.mapper;

import com.workorderhub.domain.RateCard;
import com.workorderhub.dto.RateCardDto;
import java.util.ArrayList;
import java.util.List;

/**
 * Copies RateCard fields between the entity and its DTO.
 */
public final class RateCardMapper {

    private RateCardMapper() {
    }

    public static RateCardDto toDto(RateCard entity) {
        if (entity == null) {
            return null;
        }
        RateCardDto dto = new RateCardDto();
        dto.setId(entity.getId());
        dto.setRegion(entity.getRegion());
        dto.setCategory(entity.getCategory());
        dto.setHourlyRate(entity.getHourlyRate());
        dto.setCalloutFee(entity.getCalloutFee());
        dto.setValidFrom(entity.getValidFrom());
        dto.setValidTo(entity.getValidTo());
        dto.setWeekendMultiplier(entity.getWeekendMultiplier());
        dto.setNightMultiplier(entity.getNightMultiplier());
        dto.setMinimumChargeMinutes(entity.getMinimumChargeMinutes());
        dto.setTravelRate(entity.getTravelRate());
        dto.setCurrency(entity.getCurrency());
        dto.setApprovedBy(entity.getApprovedBy());
        dto.setCreatedBy(entity.getCreatedBy());
        dto.setUpdatedBy(entity.getUpdatedBy());
        dto.setLastModifiedAt(entity.getLastModifiedAt());
        dto.setVersionNo(entity.getVersionNo());
        dto.setSourceSystem(entity.getSourceSystem());
        dto.setExternalRef(entity.getExternalRef());
        dto.setTenantCode(entity.getTenantCode());
        return dto;
    }

    public static RateCard toEntity(RateCardDto dto) {
        if (dto == null) {
            return null;
        }
        RateCard entity = new RateCard();
        entity.setId(dto.getId());
        entity.setRegion(dto.getRegion());
        entity.setCategory(dto.getCategory());
        entity.setHourlyRate(dto.getHourlyRate());
        entity.setCalloutFee(dto.getCalloutFee());
        entity.setValidFrom(dto.getValidFrom());
        entity.setValidTo(dto.getValidTo());
        entity.setWeekendMultiplier(dto.getWeekendMultiplier());
        entity.setNightMultiplier(dto.getNightMultiplier());
        entity.setMinimumChargeMinutes(dto.getMinimumChargeMinutes());
        entity.setTravelRate(dto.getTravelRate());
        entity.setCurrency(dto.getCurrency());
        entity.setApprovedBy(dto.getApprovedBy());
        entity.setCreatedBy(dto.getCreatedBy());
        entity.setUpdatedBy(dto.getUpdatedBy());
        entity.setLastModifiedAt(dto.getLastModifiedAt());
        entity.setVersionNo(dto.getVersionNo());
        entity.setSourceSystem(dto.getSourceSystem());
        entity.setExternalRef(dto.getExternalRef());
        entity.setTenantCode(dto.getTenantCode());
        return entity;
    }

    public static List<RateCardDto> toDtos(List<RateCard> entities) {
        List<RateCardDto> out = new ArrayList<>();
        if (entities == null) {
            return out;
        }
        for (RateCard entity : entities) {
            out.add(toDto(entity));
        }
        return out;
    }
}
