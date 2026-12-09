package com.workorderhub.validation;

import com.workorderhub.domain.Customer;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Customer records entered on the admin screens.
 */
@Component
public class CustomerValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Customer entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getName() != null && entity.getName().length() > 255) {
            problems.add("name must be at most 255 characters");
        }
        if (entity.getAccountCode() != null && entity.getAccountCode().length() > 255) {
            problems.add("accountCode must be at most 255 characters");
        }
        if (entity.getRegion() != null && entity.getRegion().length() > 255) {
            problems.add("region must be at most 255 characters");
        }
        if (entity.getLegalName() != null && entity.getLegalName().length() > 255) {
            problems.add("legalName must be at most 255 characters");
        }
        if (entity.getVatNumber() != null && entity.getVatNumber().length() > 255) {
            problems.add("vatNumber must be at most 255 characters");
        }
        if (entity.getBillingEmail() != null && entity.getBillingEmail().length() > 255) {
            problems.add("billingEmail must be at most 255 characters");
        }
        if (entity.getBillingEmail() != null && !entity.getBillingEmail().isBlank() && !EMAIL.matcher(entity.getBillingEmail()).matches()) {
            problems.add("billingEmail is not a valid e-mail address");
        }
        if (entity.getBillingAddress() != null && entity.getBillingAddress().length() > 255) {
            problems.add("billingAddress must be at most 255 characters");
        }
        if (entity.getPaymentTermsDays() != null && entity.getPaymentTermsDays() < 0) {
            problems.add("paymentTermsDays cannot be negative");
        }
        if (entity.getCreditLimit() != null && entity.getCreditLimit().signum() < 0) {
            problems.add("creditLimit cannot be negative");
        }
        if (entity.getAccountManager() != null && entity.getAccountManager().length() > 255) {
            problems.add("accountManager must be at most 255 characters");
        }
        if (entity.getSector() != null && entity.getSector().length() > 255) {
            problems.add("sector must be at most 255 characters");
        }
        if (entity.getSlaTier() != null && entity.getSlaTier().length() > 255) {
            problems.add("slaTier must be at most 255 characters");
        }
        if (entity.getPurchaseOrderRequired() != null && entity.getPurchaseOrderRequired().length() > 255) {
            problems.add("purchaseOrderRequired must be at most 255 characters");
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
        if (entity.getContractStart() != null && entity.getContractEnd() != null
                && entity.getContractEnd().isBefore(entity.getContractStart())) {
            problems.add("contractEnd cannot be before contractStart");
        }
        return problems;
    }

    public void check(Customer entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Customer entity) {
        return problems(entity).isEmpty();
    }
}
