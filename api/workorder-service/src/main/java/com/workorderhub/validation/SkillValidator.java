package com.workorderhub.validation;

import com.workorderhub.domain.Skill;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Skill records entered on the admin screens.
 */
@Component
public class SkillValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Skill entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getCode() != null && entity.getCode().length() > 255) {
            problems.add("code must be at most 255 characters");
        }
        if (entity.getIssuer() != null && entity.getIssuer().length() > 255) {
            problems.add("issuer must be at most 255 characters");
        }
        if (entity.getCertificateNumber() != null && entity.getCertificateNumber().length() > 255) {
            problems.add("certificateNumber must be at most 255 characters");
        }
        if (entity.getEvidenceUrl() != null && entity.getEvidenceUrl().length() > 255) {
            problems.add("evidenceUrl must be at most 255 characters");
        }
        if (entity.getVerifiedBy() != null && entity.getVerifiedBy().length() > 255) {
            problems.add("verifiedBy must be at most 255 characters");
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

    public void check(Skill entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Skill entity) {
        return problems(entity).isEmpty();
    }
}
