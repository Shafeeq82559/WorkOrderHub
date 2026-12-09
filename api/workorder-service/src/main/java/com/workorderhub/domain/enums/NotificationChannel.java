package com.workorderhub.domain.enums;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Codes stored as text in the database. Use {@link #fromCode} when reading untrusted input.
 */
public enum NotificationChannel {
    EMAIL("E-mail", "Sent by the mail job"),
    IN_APP("In app", "Shown in the bell menu"),
    SMS("Text message", "On-call only");

    private final String label;
    private final String detail;

    NotificationChannel(String label, String detail) {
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

    public static Optional<NotificationChannel> fromCode(String code) {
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
        return Arrays.stream(values()).map(NotificationChannel::getLabel).collect(Collectors.toList());
    }
}
