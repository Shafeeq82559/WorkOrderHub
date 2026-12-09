package com.workorderhub.validation;

import com.workorderhub.domain.SlaPolicy;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for SlaPolicy records entered on the admin screens.
 */
@Component
public class SlaPolicyValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(SlaPolicy entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getPriority() != null && entity.getPriority().length() > 255) {
            problems.add("priority must be at most 255 characters");
        }
        if (entity.getName() != null && entity.getName().length() > 255) {
            problems.add("name must be at most 255 characters");
        }
        if (entity.getCategory() != null && entity.getCategory().length() > 255) {
            problems.add("category must be at most 255 characters");
        }
        if (entity.getBusinessHoursOnly() != null && entity.getBusinessHoursOnly().length() > 255) {
            problems.add("businessHoursOnly must be at most 255 characters");
        }
        if (entity.getEscalationEmail() != null && entity.getEscalationEmail().length() > 255) {
            problems.add("escalationEmail must be at most 255 characters");
        }
        if (entity.getEscalationEmail() != null && !entity.getEscalationEmail().isBlank() && !EMAIL.matcher(entity.getEscalationEmail()).matches()) {
            problems.add("escalationEmail is not a valid e-mail address");
        }
        if (entity.getWarningPercent() != null && entity.getWarningPercent() < 0) {
            problems.add("warningPercent cannot be negative");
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

    public void check(SlaPolicy entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(SlaPolicy entity) {
        return problems(entity).isEmpty();
    }
}
