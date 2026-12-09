package com.workorderhub.validation;

import com.workorderhub.domain.Technician;
import com.workorderhub.exception.ValidationException;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import org.springframework.stereotype.Component;

/**
 * Field checks for Technician records entered on the admin screens.
 */
@Component
public class TechnicianValidator {

    static final Pattern EMAIL = Pattern.compile("^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$");
    static final Pattern PHONE = Pattern.compile("^[0-9 +()-]{7,20}$");

    public List<String> problems(Technician entity) {
        List<String> problems = new ArrayList<>();
        if (entity == null) {
            problems.add("record is required");
            return problems;
        }
        if (entity.getFullName() != null && entity.getFullName().length() > 255) {
            problems.add("fullName must be at most 255 characters");
        }
        if (entity.getEmail() != null && entity.getEmail().length() > 255) {
            problems.add("email must be at most 255 characters");
        }
        if (entity.getEmail() != null && !entity.getEmail().isBlank() && !EMAIL.matcher(entity.getEmail()).matches()) {
            problems.add("email is not a valid e-mail address");
        }
        if (entity.getHourlyRate() != null && entity.getHourlyRate().signum() < 0) {
            problems.add("hourlyRate cannot be negative");
        }
        if (entity.getHomeRegion() != null && entity.getHomeRegion().length() > 255) {
            problems.add("homeRegion must be at most 255 characters");
        }
        if (entity.getPhone() != null && entity.getPhone().length() > 255) {
            problems.add("phone must be at most 255 characters");
        }
        if (entity.getPhone() != null && !entity.getPhone().isBlank() && !PHONE.matcher(entity.getPhone()).matches()) {
            problems.add("phone is not a valid phone number");
        }
        if (entity.getMobile() != null && entity.getMobile().length() > 255) {
            problems.add("mobile must be at most 255 characters");
        }
        if (entity.getMobile() != null && !entity.getMobile().isBlank() && !PHONE.matcher(entity.getMobile()).matches()) {
            problems.add("mobile is not a valid phone number");
        }
        if (entity.getEmployeeNumber() != null && entity.getEmployeeNumber().length() > 255) {
            problems.add("employeeNumber must be at most 255 characters");
        }
        if (entity.getVanRegistration() != null && entity.getVanRegistration().length() > 255) {
            problems.add("vanRegistration must be at most 255 characters");
        }
        if (entity.getSupervisorEmail() != null && entity.getSupervisorEmail().length() > 255) {
            problems.add("supervisorEmail must be at most 255 characters");
        }
        if (entity.getSupervisorEmail() != null && !entity.getSupervisorEmail().isBlank() && !EMAIL.matcher(entity.getSupervisorEmail()).matches()) {
            problems.add("supervisorEmail is not a valid e-mail address");
        }
        if (entity.getContractType() != null && entity.getContractType().length() > 255) {
            problems.add("contractType must be at most 255 characters");
        }
        if (entity.getPayrollRef() != null && entity.getPayrollRef().length() > 255) {
            problems.add("payrollRef must be at most 255 characters");
        }
        if (entity.getEmergencyContact() != null && entity.getEmergencyContact().length() > 255) {
            problems.add("emergencyContact must be at most 255 characters");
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

    public void check(Technician entity) {
        List<String> problems = problems(entity);
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    public boolean isValid(Technician entity) {
        return problems(entity).isEmpty();
    }
}
