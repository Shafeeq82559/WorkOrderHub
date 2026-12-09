package com.workorderhub.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Transfer object for RateCard. Field names match the JSON the UI sends and receives.
 */
public class RateCardDto {

    private Long id;
    private String region;
    private String category;
    private BigDecimal hourlyRate;
    private BigDecimal calloutFee;
    private LocalDate validFrom;
    private LocalDate validTo;
    private BigDecimal weekendMultiplier;
    private BigDecimal nightMultiplier;
    private Long minimumChargeMinutes;
    private BigDecimal travelRate;
    private String currency;
    private String approvedBy;
    private String createdBy;
    private String updatedBy;
    private LocalDateTime lastModifiedAt;
    private Long versionNo;
    private String sourceSystem;
    private String externalRef;
    private String tenantCode;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRegion() {
        return region;
    }

    public void setRegion(String region) {
        this.region = region;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public BigDecimal getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(BigDecimal hourlyRate) {
        this.hourlyRate = hourlyRate;
    }

    public BigDecimal getCalloutFee() {
        return calloutFee;
    }

    public void setCalloutFee(BigDecimal calloutFee) {
        this.calloutFee = calloutFee;
    }

    public LocalDate getValidFrom() {
        return validFrom;
    }

    public void setValidFrom(LocalDate validFrom) {
        this.validFrom = validFrom;
    }

    public LocalDate getValidTo() {
        return validTo;
    }

    public void setValidTo(LocalDate validTo) {
        this.validTo = validTo;
    }

    public BigDecimal getWeekendMultiplier() {
        return weekendMultiplier;
    }

    public void setWeekendMultiplier(BigDecimal weekendMultiplier) {
        this.weekendMultiplier = weekendMultiplier;
    }

    public BigDecimal getNightMultiplier() {
        return nightMultiplier;
    }

    public void setNightMultiplier(BigDecimal nightMultiplier) {
        this.nightMultiplier = nightMultiplier;
    }

    public Long getMinimumChargeMinutes() {
        return minimumChargeMinutes;
    }

    public void setMinimumChargeMinutes(Long minimumChargeMinutes) {
        this.minimumChargeMinutes = minimumChargeMinutes;
    }

    public BigDecimal getTravelRate() {
        return travelRate;
    }

    public void setTravelRate(BigDecimal travelRate) {
        this.travelRate = travelRate;
    }

    public String getCurrency() {
        return currency;
    }

    public void setCurrency(String currency) {
        this.currency = currency;
    }

    public String getApprovedBy() {
        return approvedBy;
    }

    public void setApprovedBy(String approvedBy) {
        this.approvedBy = approvedBy;
    }

    public String getCreatedBy() {
        return createdBy;
    }

    public void setCreatedBy(String createdBy) {
        this.createdBy = createdBy;
    }

    public String getUpdatedBy() {
        return updatedBy;
    }

    public void setUpdatedBy(String updatedBy) {
        this.updatedBy = updatedBy;
    }

    public LocalDateTime getLastModifiedAt() {
        return lastModifiedAt;
    }

    public void setLastModifiedAt(LocalDateTime lastModifiedAt) {
        this.lastModifiedAt = lastModifiedAt;
    }

    public Long getVersionNo() {
        return versionNo;
    }

    public void setVersionNo(Long versionNo) {
        this.versionNo = versionNo;
    }

    public String getSourceSystem() {
        return sourceSystem;
    }

    public void setSourceSystem(String sourceSystem) {
        this.sourceSystem = sourceSystem;
    }

    public String getExternalRef() {
        return externalRef;
    }

    public void setExternalRef(String externalRef) {
        this.externalRef = externalRef;
    }

    public String getTenantCode() {
        return tenantCode;
    }

    public void setTenantCode(String tenantCode) {
        this.tenantCode = tenantCode;
    }
}
