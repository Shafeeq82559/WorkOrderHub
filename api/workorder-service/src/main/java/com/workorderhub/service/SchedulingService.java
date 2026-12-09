package com.workorderhub.service;

import com.workorderhub.domain.Technician;
import com.workorderhub.domain.WorkOrder;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

/**
 * Suggests technicians for a work order: right region, right skill, fewest open jobs.
 */
@Service
public class SchedulingService {

    static final Map<String, String> CATEGORY_SKILL = Map.of(
            "HVAC", "F-GAS",
            "ELECTRICAL", "18TH-ED",
            "PLUMBING", "WATER-REGS",
            "LIFT", "LIFT-ENG",
            "FIRE_SAFETY", "BAFE",
            "ROOFING", "WORK-AT-HEIGHT",
            "GENERAL", "GENERAL");

    private final TechnicianService technicians;
    private final JdbcTemplate jdbc;

    public SchedulingService(TechnicianService technicians, JdbcTemplate jdbc) {
        this.technicians = technicians;
        this.jdbc = jdbc;
    }

    public List<Technician> suggest(WorkOrder workOrder, String region, LocalDate onDay, int max) {
        String skill = CATEGORY_SKILL.getOrDefault(workOrder.getCategory(), "GENERAL");
        List<Technician> candidates = new ArrayList<>();
        for (Technician t : technicians.activeInRegion(region)) {
            if (hasValidSkill(t.getId(), skill, onDay)) {
                candidates.add(t);
            }
        }
        Map<Long, Integer> load = openJobs();
        candidates.sort(Comparator.comparing((Technician t) -> load.getOrDefault(t.getId(), 0))
                .thenComparing(Technician::getFullName));
        return candidates.size() > max ? candidates.subList(0, max) : candidates;
    }

    boolean hasValidSkill(Long technicianId, String skill, LocalDate onDay) {
        Integer n = jdbc.queryForObject("SELECT COUNT(*) FROM skills WHERE technician_id = ? AND code = ? "
                + "AND (certified_until IS NULL OR certified_until >= ?)", Integer.class, technicianId, skill,
                java.sql.Date.valueOf(onDay));
        return n != null && n > 0;
    }

    Map<Long, Integer> openJobs() {
        Map<Long, Integer> out = new HashMap<>();
        jdbc.query("SELECT assigned_technician_id, COUNT(*) AS n FROM work_orders WHERE status = 'IN_PROGRESS' "
                + "AND assigned_technician_id IS NOT NULL GROUP BY assigned_technician_id",
                rs -> {
                    out.put(rs.getLong("assigned_technician_id"), rs.getInt("n"));
                });
        return out;
    }
}
