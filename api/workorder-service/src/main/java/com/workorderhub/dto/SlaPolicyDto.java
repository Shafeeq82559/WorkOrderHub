package com.workorderhub.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Transfer object for SlaPolicy. Field names match the JSON the UI sends and receives.
 */
public class SlaPolicyDto {

    private Long id;
    private String priority;
    private int responseHours;
    private int resolutionHours;
    private boolean active;
    private String name;
    private String category;
    private String businessHoursOnly;
    private String escalationEmail;
    private Long warningPercent;
    private LocalDate validFrom;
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

    public String getPriority() {
        return priority;
    }

    public void setPriority(String priority) {
        this.priority = priority;
    }

    public int getResponseHours() {
        return responseHours;
    }

    public void setResponseHours(int responseHours) {
        this.responseHours = responseHours;
    }

    public int getResolutionHours() {
        return resolutionHours;
    }

    public void setResolutionHours(int resolutionHours) {
        this.resolutionHours = resolutionHours;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getBusinessHoursOnly() {
        return businessHoursOnly;
    }

    public void setBusinessHoursOnly(String businessHoursOnly) {
        this.businessHoursOnly = businessHoursOnly;
    }

    public String getEscalationEmail() {
        return escalationEmail;
    }

    public void setEscalationEmail(String escalationEmail) {
        this.escalationEmail = escalationEmail;
    }

    public Long getWarningPercent() {
        return warningPercent;
    }

    public void setWarningPercent(Long warningPercent) {
        this.warningPercent = warningPercent;
    }

    public LocalDate getValidFrom() {
        return validFrom;
    }

    public void setValidFrom(LocalDate validFrom) {
        this.validFrom = validFrom;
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
