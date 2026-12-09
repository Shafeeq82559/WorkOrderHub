package com.workorderhub.validation;

import com.workorderhub.domain.Site;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Site records entered on the admin screens.
 */
@Component
public class SiteValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Site entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getName() != null && entity.getName().length() > 255) {
            problems.add("name must be at most 255 characters");
        }
        if (entity.getAddressLine() != null && entity.getAddressLine().length() > 255) {
            problems.add("addressLine must be at most 255 characters");
        }
        if (entity.getCity() != null && entity.getCity().length() > 255) {
            problems.add("city must be at most 255 characters");
        }
        if (entity.getPostcode() != null && entity.getPostcode().length() > 255) {
            problems.add("postcode must be at most 255 characters");
        }
        if (entity.getSiteManager() != null && entity.getSiteManager().length() > 255) {
            problems.add("siteManager must be at most 255 characters");
        }
        if (entity.getAddressLine2() != null && entity.getAddressLine2().length() > 255) {
            problems.add("addressLine2 must be at most 255 characters");
        }
        if (entity.getCounty() != null && entity.getCounty().length() > 255) {
            problems.add("county must be at most 255 characters");
        }
        if (entity.getCountry() != null && entity.getCountry().length() > 255) {
            problems.add("country must be at most 255 characters");
        }
        if (entity.getLatitude() != null && entity.getLatitude().signum() < 0) {
            problems.add("latitude cannot be negative");
        }
        if (entity.getLongitude() != null && entity.getLongitude().signum() < 0) {
            problems.add("longitude cannot be negative");
        }
        if (entity.getFloorArea() != null && entity.getFloorArea().signum() < 0) {
            problems.add("floorArea cannot be negative");
        }
        if (entity.getBuildingType() != null && entity.getBuildingType().length() > 255) {
            problems.add("buildingType must be at most 255 characters");
        }
        if (entity.getOpeningHours() != null && entity.getOpeningHours().length() > 255) {
            problems.add("openingHours must be at most 255 characters");
        }
        if (entity.getAccessNotes() != null && entity.getAccessNotes().length() > 255) {
            problems.add("accessNotes must be at most 255 characters");
        }
        if (entity.getKeyHolder() != null && entity.getKeyHolder().length() > 255) {
            problems.add("keyHolder must be at most 255 characters");
        }
        if (entity.getKeyHolderPhone() != null && entity.getKeyHolderPhone().length() > 255) {
            problems.add("keyHolderPhone must be at most 255 characters");
        }
        if (entity.getKeyHolderPhone() != null && !entity.getKeyHolderPhone().isBlank() && !PHONE.matcher(entity.getKeyHolderPhone()).matches()) {
            problems.add("keyHolderPhone is not a valid phone number");
        }
        if (entity.getRegion() != null && entity.getRegion().length() > 255) {
            problems.add("region must be at most 255 characters");
        }
        if (entity.getCostCenterCode() != null && entity.getCostCenterCode().length() > 255) {
            problems.add("costCenterCode must be at most 255 characters");
        }
        if (entity.getListedBuilding() != null && entity.getListedBuilding().length() > 255) {
            problems.add("listedBuilding must be at most 255 characters");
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
        return problems;
    }

    public void check(Site entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Site entity) {
        return problems(entity).isEmpty();
    }
}
