package com.workorderhub.validation;

import com.workorderhub.domain.InvoiceLine;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for InvoiceLine records entered on the admin screens.
 */
@Component
public class InvoiceLineValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(InvoiceLine entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getLineType() != null && entity.getLineType().length() > 255) {
            problems.add("lineType must be at most 255 characters");
        }
        if (entity.getDescription() != null && entity.getDescription().length() > 4000) {
            problems.add("description must be at most 4000 characters");
        }
        if (entity.getQuantity() != null && entity.getQuantity().signum() < 0) {
            problems.add("quantity cannot be negative");
        }
        if (entity.getUnitAmount() != null && entity.getUnitAmount().signum() < 0) {
            problems.add("unitAmount cannot be negative");
        }
        if (entity.getLineTotal() != null && entity.getLineTotal().signum() < 0) {
            problems.add("lineTotal cannot be negative");
        }
        if (entity.getTaxCode() != null && entity.getTaxCode().length() > 255) {
            problems.add("taxCode must be at most 255 characters");
        }
        if (entity.getTaxAmount() != null && entity.getTaxAmount().signum() < 0) {
            problems.add("taxAmount cannot be negative");
        }
        if (entity.getLedgerCode() != null && entity.getLedgerCode().length() > 255) {
            problems.add("ledgerCode must be at most 255 characters");
        }
        if (entity.getSourceRef() != null && entity.getSourceRef().length() > 255) {
            problems.add("sourceRef must be at most 255 characters");
        }
        if (entity.getSortOrder() != null && entity.getSortOrder() < 0) {
            problems.add("sortOrder cannot be negative");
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

    public void check(InvoiceLine entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(InvoiceLine entity) {
        return problems(entity).isEmpty();
    }
}
