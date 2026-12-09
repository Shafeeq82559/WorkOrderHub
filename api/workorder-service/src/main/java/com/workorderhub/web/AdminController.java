package com.workorderhub.web;

import com.workorderhub.service.SchedulingService;
import com.workorderhub.service.TechnicianService;
import com.workorderhub.service.WorkOrderQueryService;
import com.workorderhub.service.WorkOrderService;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * Back-office endpoints for the admin console.
 */
@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final WorkOrderService workOrders;
    private final WorkOrderQueryService queries;
    private final SchedulingService scheduling;
    private final TechnicianService technicians;

    public AdminController(WorkOrderService workOrders, WorkOrderQueryService queries, SchedulingService scheduling,
                           TechnicianService technicians) {
        this.workOrders = workOrders;
        this.queries = queries;
        this.scheduling = scheduling;
        this.technicians = technicians;
    }

    @GetMapping("/work-orders/{id}/suggested-technicians")
    public List<Map<String, Object>> suggest(@PathVariable Long id,
                                             @RequestParam(value = "region", defaultValue = "CENTRAL") String region) {
        return scheduling.suggest(workOrders.get(id), region, LocalDate.now(), 5).stream().map(t -> {
            Map<String, Object> m = new LinkedHashMap<>();
            m.put("id", t.getId());
            m.put("fullName", t.getFullName());
            m.put("email", t.getEmail());
            return m;
        }).toList();
    }

    @GetMapping("/workload")
    public List<Map<String, Object>> workload() {
        return queries.technicianWorkload(LocalDate.now());
    }

    @GetMapping("/technicians/count")
    public Map<String, Integer> technicianCount() {
        return Map.of("count", technicians.count());
    }
}
