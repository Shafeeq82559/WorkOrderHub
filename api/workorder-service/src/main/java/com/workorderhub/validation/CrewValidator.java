package com.workorderhub.validation;

import com.workorderhub.domain.Crew;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Crew records entered on the admin screens.
 */
@Component
public class CrewValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Crew entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getName() != null && entity.getName().length() > 255) {
            problems.add("name must be at most 255 characters");
        }
        if (entity.getSupervisorEmail() != null && entity.getSupervisorEmail().length() > 255) {
            problems.add("supervisorEmail must be at most 255 characters");
        }
        if (entity.getSupervisorEmail() != null && !entity.getSupervisorEmail().isBlank() && !EMAIL.matcher(entity.getSupervisorEmail()).matches()) {
            problems.add("supervisorEmail is not a valid e-mail address");
        }
        if (entity.getRegion() != null && entity.getRegion().length() > 255) {
            problems.add("region must be at most 255 characters");
        }
        if (entity.getDepotCode() != null && entity.getDepotCode().length() > 255) {
            problems.add("depotCode must be at most 255 characters");
        }
        if (entity.getVanCount() != null && entity.getVanCount() < 0) {
            problems.add("vanCount cannot be negative");
        }
        if (entity.getShiftPattern() != null && entity.getShiftPattern().length() > 255) {
            problems.add("shiftPattern must be at most 255 characters");
        }
        if (entity.getOnCallRota() != null && entity.getOnCallRota().length() > 255) {
            problems.add("onCallRota must be at most 255 characters");
        }
        if (entity.getCostCenterCode() != null && entity.getCostCenterCode().length() > 255) {
            problems.add("costCenterCode must be at most 255 characters");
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

    public void check(Crew entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Crew entity) {
        return problems(entity).isEmpty();
    }
}
