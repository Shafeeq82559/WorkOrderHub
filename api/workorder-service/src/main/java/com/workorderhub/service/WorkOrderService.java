package com.workorderhub.service;

import com.workorderhub.domain.Site;
import com.workorderhub.domain.Technician;
import com.workorderhub.domain.WorkOrder;
import com.workorderhub.dto.WorkOrderDto;
import com.workorderhub.exception.ConflictException;
import com.workorderhub.exception.NotFoundException;
import com.workorderhub.exception.ValidationException;
import com.workorderhub.repository.SiteRepository;
import com.workorderhub.repository.TechnicianRepository;
import com.workorderhub.repository.WorkOrderRepository;
import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Creates work orders and moves them through their life cycle.
 */
@Service
public class WorkOrderService {

    private static final Logger LOG = LoggerFactory.getLogger(WorkOrderService.class);

    static final Set<String> PRIORITIES = Set.of("LOW", "MEDIUM", "HIGH", "EMERGENCY");
    static final Set<String> CATEGORIES = Set.of("HVAC", "ELECTRICAL", "PLUMBING", "LIFT", "FIRE_SAFETY", "ROOFING",
            "GENERAL");
    static final Set<String> CLOSED = Set.of("COMPLETED", "INVOICED", "CANCELLED", "REJECTED");
    static final String ENTITY = "WORK_ORDER";

    private final WorkOrderRepository workOrders;
    private final SiteRepository sites;
    private final TechnicianRepository technicians;
    private final WorkOrderNumberGenerator numbers;
    private final SlaService slaService;
    private final ApprovalService approvalService;
    private final AuditService auditService;
    private final NotificationService notificationService;
    private final Clock clock;

    public WorkOrderService(WorkOrderRepository workOrders, SiteRepository sites, TechnicianRepository technicians,
                            WorkOrderNumberGenerator numbers, SlaService slaService, ApprovalService approvalService,
                            AuditService auditService, NotificationService notificationService, Clock clock) {
        this.workOrders = workOrders;
        this.sites = sites;
        this.technicians = technicians;
        this.numbers = numbers;
        this.slaService = slaService;
        this.approvalService = approvalService;
        this.auditService = auditService;
        this.notificationService = notificationService;
        this.clock = clock;
    }

    @Transactional
    public WorkOrder create(WorkOrderDto request, String requesterEmail) {
        validate(request);
        Site site = sites.findById(request.getSiteId())
                .orElseThrow(() -> new ValidationException("Unknown site " + request.getSiteId()));
        LocalDateTime now = LocalDateTime.now(clock);

        WorkOrder wo = new WorkOrder();
        wo.setOrderNumber(numbers.next(LocalDate.now(clock)));
        wo.setSiteId(site.getId());
        wo.setAssetId(request.getAssetId());
        wo.setRequesterEmail(requesterEmail);
        wo.setCategory(request.getCategory());
        wo.setPriority(request.getPriority());
        wo.setDescription(request.getDescription().trim());
        wo.setEstimatedCost(request.getEstimatedCost() == null ? BigDecimal.ZERO : request.getEstimatedCost());
        wo.setCurrency(request.getCurrency() == null ? "GBP" : request.getCurrency());
        wo.setCostCenterCode(request.getCostCenterCode());
        wo.setStatus("SUBMITTED");
        wo.setCreatedAt(now);
        wo.setUpdatedAt(now);
        wo.setDueBy(slaService.responseDue(request.getPriority(), now, regionOf(site)));
        WorkOrder saved = workOrders.save(wo);

        auditService.record(ENTITY, saved.getId(), "CREATED", requesterEmail, "Created " + saved.getOrderNumber());
        approvalService.requestApproval(saved);
        LOG.info("Work order {} created by {}", saved.getOrderNumber(), requesterEmail);
        return saved;
    }

    void validate(WorkOrderDto request) {
        List<String> problems = new ArrayList<>();
        if (request == null) {
            throw new ValidationException("Request body is required");
        }
        if (request.getSiteId() == null) {
            problems.add("siteId is required");
        }
        if (request.getPriority() == null || !PRIORITIES.contains(request.getPriority())) {
            problems.add("priority must be one of " + PRIORITIES);
        }
        if (request.getCategory() == null || !CATEGORIES.contains(request.getCategory())) {
            problems.add("category must be one of " + CATEGORIES);
        }
        if (request.getDescription() == null || request.getDescription().isBlank()) {
            problems.add("description is required");
        }
        if (request.getEstimatedCost() != null && request.getEstimatedCost().signum() < 0) {
            problems.add("estimatedCost cannot be negative");
        }
        if (!problems.isEmpty()) {
            throw new ValidationException(problems);
        }
    }

    @Transactional
    public WorkOrder updateStatus(Long id, String newStatus, String actor) {
        WorkOrder wo = get(id);
        String old = wo.getStatus();
        if (CLOSED.contains(old)) {
            throw new ConflictException("Work order " + wo.getOrderNumber() + " is " + old);
        }
        wo.setStatus(newStatus);
        wo.setUpdatedAt(LocalDateTime.now(clock));
        WorkOrder saved = workOrders.save(wo);
        auditService.record(ENTITY, id, "STATUS_CHANGED", actor, old + " -> " + newStatus);
        return saved;
    }

    @Transactional
    public WorkOrder cancel(Long id, String actor, String reason) {
        WorkOrder wo = get(id);
        if ("COMPLETED".equals(wo.getStatus()) || "INVOICED".equals(wo.getStatus())) {
            throw new ConflictException("Completed work orders cannot be cancelled");
        }
        wo.setStatus("CANCELLED");
        wo.setUpdatedAt(LocalDateTime.now(clock));
        LOG.info("Work order {} cancelled by {}: {}", wo.getOrderNumber(), actor, reason);
        return workOrders.save(wo);
    }

    @Transactional
    public WorkOrder assignTechnician(Long id, Long technicianId, String actor) {
        WorkOrder wo = get(id);
        Technician tech = technicians.findById(technicianId)
                .orElseThrow(() -> new NotFoundException("Technician " + technicianId + " not found"));
        if (!tech.isActive()) {
            throw new ConflictException(tech.getFullName() + " is not active");
        }
        wo.setAssignedTechnicianId(technicianId);
        wo.setStatus("IN_PROGRESS");
        wo.setUpdatedAt(LocalDateTime.now(clock));
        WorkOrder saved = workOrders.save(wo);
        auditService.record(ENTITY, id, "ASSIGNED", actor, "Assigned to " + tech.getEmail());
        notificationService.technicianAssigned(saved, tech.getEmail());
        return saved;
    }

    @Transactional
    public WorkOrder complete(Long id, String actor) {
        WorkOrder wo = updateStatus(id, "COMPLETED", actor);
        LOG.info("Work order {} completed", wo.getOrderNumber());
        return wo;
    }

    public WorkOrder get(Long id) {
        return workOrders.findById(id).orElseThrow(() -> new NotFoundException("Work order " + id + " not found"));
    }

    private static String regionOf(Site site) {
        String city = site.getCity() == null ? "" : site.getCity().trim().toUpperCase();
        if (city.isEmpty()) {
            return "CENTRAL";
        }
        return RegionLookup.regionForCity(city);
    }
}
