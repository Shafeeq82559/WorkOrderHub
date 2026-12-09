package com.workorderhub.validation;

import com.workorderhub.domain.Holiday;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Holiday records entered on the admin screens.
 */
@Component
public class HolidayValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Holiday entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getRegion() != null && entity.getRegion().length() > 255) {
            problems.add("region must be at most 255 characters");
        }
        if (entity.getName() != null && entity.getName().length() > 255) {
            problems.add("name must be at most 255 characters");
        }
        if (entity.getHalfDay() != null && entity.getHalfDay().length() > 255) {
            problems.add("halfDay must be at most 255 characters");
        }
        if (entity.getSource() != null && entity.getSource().length() > 255) {
            problems.add("source must be at most 255 characters");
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

    public void check(Holiday entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Holiday entity) {
        return problems(entity).isEmpty();
    }
}
