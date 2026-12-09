package com.workorderhub.validation;

import com.workorderhub.domain.Asset;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Asset records entered on the admin screens.
 */
@Component
public class AssetValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Asset entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getAssetTag() != null && entity.getAssetTag().length() > 255) {
            problems.add("assetTag must be at most 255 characters");
        }
        if (entity.getCategory() != null && entity.getCategory().length() > 255) {
            problems.add("category must be at most 255 characters");
        }
        if (entity.getManufacturer() != null && entity.getManufacturer().length() > 255) {
            problems.add("manufacturer must be at most 255 characters");
        }
        if (entity.getModel() != null && entity.getModel().length() > 255) {
            problems.add("model must be at most 255 characters");
        }
        if (entity.getSerialNumber() != null && entity.getSerialNumber().length() > 255) {
            problems.add("serialNumber must be at most 255 characters");
        }
        if (entity.getStatus() != null && entity.getStatus().length() > 255) {
            problems.add("status must be at most 255 characters");
        }
        if (entity.getDescription() != null && entity.getDescription().length() > 4000) {
            problems.add("description must be at most 4000 characters");
        }
        if (entity.getLocationInSite() != null && entity.getLocationInSite().length() > 255) {
            problems.add("locationInSite must be at most 255 characters");
        }
        if (entity.getServiceIntervalDays() != null && entity.getServiceIntervalDays() < 0) {
            problems.add("serviceIntervalDays cannot be negative");
        }
        if (entity.getReplacementCost() != null && entity.getReplacementCost().signum() < 0) {
            problems.add("replacementCost cannot be negative");
        }
        if (entity.getCriticality() != null && entity.getCriticality().length() > 255) {
            problems.add("criticality must be at most 255 characters");
        }
        if (entity.getBarcode() != null && entity.getBarcode().length() > 255) {
            problems.add("barcode must be at most 255 characters");
        }
        if (entity.getRefrigerantType() != null && entity.getRefrigerantType().length() > 255) {
            problems.add("refrigerantType must be at most 255 characters");
        }
        if (entity.getCapacity() != null && entity.getCapacity().length() > 255) {
            problems.add("capacity must be at most 255 characters");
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
        if (entity.getLastServicedOn() != null && entity.getNextServiceDue() != null
                && entity.getNextServiceDue().isBefore(entity.getLastServicedOn())) {
            problems.add("nextServiceDue cannot be before lastServicedOn");
        }
        return problems;
    }

    public void check(Asset entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Asset entity) {
        return problems(entity).isEmpty();
    }
}
