package com.workorderhub.validation;

import com.workorderhub.domain.RateCard;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for RateCard records entered on the admin screens.
 */
@Component
public class RateCardValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(RateCard entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getRegion() != null && entity.getRegion().length() > 255) {
            problems.add("region must be at most 255 characters");
        }
        if (entity.getCategory() != null && entity.getCategory().length() > 255) {
            problems.add("category must be at most 255 characters");
        }
        if (entity.getHourlyRate() != null && entity.getHourlyRate().signum() < 0) {
            problems.add("hourlyRate cannot be negative");
        }
        if (entity.getCalloutFee() != null && entity.getCalloutFee().signum() < 0) {
            problems.add("calloutFee cannot be negative");
        }
        if (entity.getWeekendMultiplier() != null && entity.getWeekendMultiplier().signum() < 0) {
            problems.add("weekendMultiplier cannot be negative");
        }
        if (entity.getNightMultiplier() != null && entity.getNightMultiplier().signum() < 0) {
            problems.add("nightMultiplier cannot be negative");
        }
        if (entity.getMinimumChargeMinutes() != null && entity.getMinimumChargeMinutes() < 0) {
            problems.add("minimumChargeMinutes cannot be negative");
        }
        if (entity.getTravelRate() != null && entity.getTravelRate().signum() < 0) {
            problems.add("travelRate cannot be negative");
        }
        if (entity.getCurrency() != null && entity.getCurrency().length() > 255) {
            problems.add("currency must be at most 255 characters");
        }
        if (entity.getApprovedBy() != null && entity.getApprovedBy().length() > 255) {
            problems.add("approvedBy must be at most 255 characters");
        }
        if (entity.getCreatedBy() != null && entity.getCreatedBy().length() > 255) {
            problems.add("createdBy must be at most 255 characters");
        }
        if (entity.getUpdatedBy() != null && entity.getUpdatedBy().length() > 255) {
            problems.add("updatedBy must be at most 255 characters");
        }
        if (entity.getSourceSystem() != null && entity.getSourceSystem().length() > 255) {
            problems.add("sourceSystem must be at most 255 characters");
        }
        if (entity.getExternalRef() != null && entity.getExternalRef().length() > 255) {
            problems.add("externalRef must be at most 255 characters");
        }
        if (entity.getTenantCode() != null && entity.getTenantCode().length() > 255) {
            problems.add("tenantCode must be at most 255 characters");
        }
        if (entity.getValidFrom() != null && entity.getValidTo() != null
                && entity.getValidTo().isBefore(entity.getValidFrom())) {
            problems.add("validTo cannot be before validFrom");
        }
        return problems;
    }

    public void check(RateCard entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(RateCard entity) {
        return problems(entity).isEmpty();
    }
}
