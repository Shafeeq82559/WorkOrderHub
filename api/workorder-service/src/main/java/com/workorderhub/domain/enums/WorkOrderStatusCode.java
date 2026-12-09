package com.workorderhub.domain.enums;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Codes stored as text in the database. Use {@link #fromCode} when reading untrusted input.
 */
public enum WorkOrderStatusCode {
    DRAFT("Draft", "Not yet submitted"),
    SUBMITTED("Submitted", "Waiting for approval"),
    APPROVED("Approved", "Ready to schedule"),
    REJECTED("Rejected", "Turned down by an approver"),
    IN_PROGRESS("In progress", "Technician assigned"),
    COMPLETED("Completed", "Work finished"),
    INVOICED("Invoiced", "Invoice issued"),
    CANCELLED("Cancelled", "Withdrawn");

    private final String label;
    private final String detail;

    WorkOrderStatusCode(String label, String detail) {
        this.label = label;
        this.detail = detail;
    }

    public String getLabel() {
        return label;
    }

    public String getDetail() {
        return detail;
    }

    public String code() {
        return name();
    }

    public static Optional<WorkOrderStatusCode> fromCode(String code) {
        if (code == null) {
            return Optional.empty();
        }
        String wanted = code.trim().toUpperCase();
        return Arrays.stream(values()).filter(v -> v.name().equals(wanted)).findFirst();
    }

    public static boolean isValid(String code) {
        return fromCode(code).isPresent();
    }

    public static List<String> codes() {
        return Arrays.stream(values()).map(Enum::name).collect(Collectors.toList());
    }

    public static List<String> labels() {
        return Arrays.stream(values()).map(WorkOrderStatusCode::getLabel).collect(Collectors.toList());
    }
}
