package com.workorderhub.service;

import com.workorderhub.domain.WorkOrder;
import com.workorderhub.util.WorkflowDateHelper;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Map;
import java.util.Set;
import org.springframework.stereotype.Service;

/**
 * Response-time rules per priority. Emergency work runs on the clock; everything else on business hours.
 */
@Service
public class SlaService {

    static final Map<String, Integer> RESPONSE_HOURS = Map.of(
            "LOW", 72,
            "MEDIUM", 24,
            "HIGH", 8,
            "EMERGENCY", 4);

    static final Map<String, Integer> RESOLUTION_HOURS = Map.of(
            "LOW", 240,
            "MEDIUM", 120,
            "HIGH", 48,
            "EMERGENCY", 24);

    private final HolidayService holidayService;
    private final Clock clock;

    public SlaService(HolidayService holidayService, Clock clock) {
        this.holidayService = holidayService;
        this.clock = clock;
    }

    public LocalDateTime responseDue(String priority, LocalDateTime from, String region) {
        int hours = hoursFor(RESPONSE_HOURS, priority);
        if ("EMERGENCY".equals(priority)) {
            return from.plusHours(hours);
        }
        Set<LocalDate> holidays = holidayService.datesFor(region);
        return WorkflowDateHelper.addBusinessHours(from, hours, holidays);
    }

    public LocalDateTime resolutionDue(String priority, LocalDateTime from, String region) {
        int hours = hoursFor(RESOLUTION_HOURS, priority);
        if ("EMERGENCY".equals(priority)) {
            return from.plusHours(hours);
        }
        return WorkflowDateHelper.addBusinessHours(from, hours, holidayService.datesFor(region));
    }

    public boolean isResponseBreached(WorkOrder workOrder) {
        if (workOrder.getDueBy() == null) {
            return false;
        }
        boolean open = "SUBMITTED".equals(workOrder.getStatus()) || "APPROVED".equals(workOrder.getStatus());
        return open && workOrder.getAssignedTechnicianId() == null
                && LocalDateTime.now(clock).isAfter(workOrder.getDueBy());
    }

    static int hoursFor(Map<String, Integer> table, String priority) {
        Integer hours = table.get(priority == null ? "" : priority.toUpperCase());
        if (hours == null) {
            throw new IllegalArgumentException("Unknown priority: " + priority);
        }
        return hours;
    }
}
