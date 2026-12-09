package com.workorderhub.web;

import com.workorderhub.config.CurrentUser;
import com.workorderhub.domain.WorkOrder;
import com.workorderhub.dto.WorkOrderDto;
import com.workorderhub.mapper.WorkOrderMapper;
import com.workorderhub.service.AuditService;
import com.workorderhub.service.WorkOrderService;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Commands on a single work order: raise, assign, complete, cancel.
 */
@RestController
@RequestMapping("/api/work-orders")
public class WorkOrderController {

    private final WorkOrderService workOrderService;
    private final AuditService auditService;

    public WorkOrderController(WorkOrderService workOrderService, AuditService auditService) {
        this.workOrderService = workOrderService;
        this.auditService = auditService;
    }

    @PostMapping
    public ResponseEntity<WorkOrderDto> create(@RequestBody WorkOrderDto body,
                                               @RequestHeader(CurrentUser.HEADER) String user) {
        WorkOrder saved = workOrderService.create(body, CurrentUser.normalise(user));
        return ResponseEntity.ok(WorkOrderMapper.toDto(saved));
    }

    @GetMapping("/{id}")
    public WorkOrderDto get(@PathVariable Long id) {
        return WorkOrderMapper.toDto(workOrderService.get(id));
    }

    @PostMapping("/{id}/assign")
    public WorkOrderDto assign(@PathVariable Long id, @RequestBody Map<String, Long> body,
                               @RequestHeader(CurrentUser.HEADER) String user) {
        return WorkOrderMapper.toDto(workOrderService.assignTechnician(id, body.get("technicianId"),
                CurrentUser.normalise(user)));
    }

    @PostMapping("/{id}/complete")
    public WorkOrderDto complete(@PathVariable Long id, @RequestHeader(CurrentUser.HEADER) String user) {
        return WorkOrderMapper.toDto(workOrderService.complete(id, CurrentUser.normalise(user)));
    }

    @PostMapping("/{id}/cancel")
    public WorkOrderDto cancel(@PathVariable Long id, @RequestBody(required = false) Map<String, String> body,
                               @RequestHeader(CurrentUser.HEADER) String user) {
        String reason = body == null ? null : body.get("reason");
        return WorkOrderMapper.toDto(workOrderService.cancel(id, CurrentUser.normalise(user), reason));
    }

    @GetMapping("/{id}/history")
    public List<?> history(@PathVariable Long id) {
        return auditService.history("WORK_ORDER", id);
    }
}
