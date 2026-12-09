package com.workorderhub.validation;

import com.workorderhub.domain.CostCenter;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for CostCenter records entered on the admin screens.
 */
@Component
public class CostCenterValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(CostCenter entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getCode() != null && entity.getCode().length() > 255) {
            problems.add("code must be at most 255 characters");
        }
        if (entity.getName() != null && entity.getName().length() > 255) {
            problems.add("name must be at most 255 characters");
        }
        if (entity.getOwnerEmail() != null && entity.getOwnerEmail().length() > 255) {
            problems.add("ownerEmail must be at most 255 characters");
        }
        if (entity.getOwnerEmail() != null && !entity.getOwnerEmail().isBlank() && !EMAIL.matcher(entity.getOwnerEmail()).matches()) {
            problems.add("ownerEmail is not a valid e-mail address");
        }
        if (entity.getBudget() != null && entity.getBudget().signum() < 0) {
            problems.add("budget cannot be negative");
        }
        if (entity.getDepartment() != null && entity.getDepartment().length() > 255) {
            problems.add("department must be at most 255 characters");
        }
        if (entity.getFinanceContact() != null && entity.getFinanceContact().length() > 255) {
            problems.add("financeContact must be at most 255 characters");
        }
        if (entity.getBudgetYear() != null && entity.getBudgetYear() < 0) {
            problems.add("budgetYear cannot be negative");
        }
        if (entity.getSpentToDate() != null && entity.getSpentToDate().signum() < 0) {
            problems.add("spentToDate cannot be negative");
        }
        if (entity.getParentCode() != null && entity.getParentCode().length() > 255) {
            problems.add("parentCode must be at most 255 characters");
        }
        if (entity.getLedgerCode() != null && entity.getLedgerCode().length() > 255) {
            problems.add("ledgerCode must be at most 255 characters");
        }
        if (entity.getStatus() != null && entity.getStatus().length() > 255) {
            problems.add("status must be at most 255 characters");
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

    public void check(CostCenter entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(CostCenter entity) {
        return problems(entity).isEmpty();
    }
}
