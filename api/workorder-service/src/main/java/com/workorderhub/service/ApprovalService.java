package com.workorderhub.service;

import com.workorderhub.domain.Approval;
import com.workorderhub.domain.WorkOrder;
import com.workorderhub.exception.ConflictException;
import com.workorderhub.exception.NotFoundException;
import com.workorderhub.exception.ValidationException;
import com.workorderhub.repository.ApprovalRepository;
import com.workorderhub.repository.WorkOrderRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Runs the approval steps for a work order: request, approve, reject.
 */
@Service
public class ApprovalService {

    private static final Logger LOG = LoggerFactory.getLogger(ApprovalService.class);
    static final int MIN_REJECT_REASON = 10;
    static final String PENDING = "PENDING";

    private final ApprovalRepository approvals;
    private final WorkOrderRepository workOrders;
    private final ApprovalRoutingService routing;
    private final NotificationService notifications;
    private final AuditService audit;
    private final Clock clock;

    public ApprovalService(ApprovalRepository approvals, WorkOrderRepository workOrders,
                           ApprovalRoutingService routing, NotificationService notifications, AuditService audit,
                           Clock clock) {
        this.approvals = approvals;
        this.workOrders = workOrders;
        this.routing = routing;
        this.notifications = notifications;
        this.audit = audit;
        this.clock = clock;
    }

    @Transactional
    public Approval requestApproval(WorkOrder workOrder) {
        return openLevel(workOrder, 1);
    }

    @Transactional
    public Approval approve(Long approvalId, String approverEmail, String comment) {
        Approval approval = pending(approvalId);
        WorkOrder wo = workOrders.findById(approval.getWorkOrderId())
                .orElseThrow(() -> new NotFoundException("Work order " + approval.getWorkOrderId() + " not found"));

        approval.setDecision("APPROVED");
        approval.setReason(comment);
        approval.setApproverEmail(approverEmail);
        approval.setDecidedAt(LocalDateTime.now(clock));
        approvals.save(approval);
        audit.record(WorkOrderService.ENTITY, wo.getId(), "APPROVED_L" + approval.getApprovalLevel(), approverEmail,
                comment);

        if (approval.getApprovalLevel() == 1) {
            notifications.workOrderApproved(wo, approverEmail);
        }

        int needed = routing.levelsRequired(wo.getEstimatedCost());
        if (approval.getApprovalLevel() < needed) {
            openLevel(wo, approval.getApprovalLevel() + 1);
        } else {
            wo.setStatus("APPROVED");
            wo.setUpdatedAt(LocalDateTime.now(clock));
            workOrders.save(wo);
        }
        return approval;
    }

    @Transactional
    public Approval reject(Long approvalId, String approverEmail, String reason) {
        if (reason == null || reason.trim().length() < MIN_REJECT_REASON) {
            throw new ValidationException("A rejection reason of at least " + MIN_REJECT_REASON
                    + " characters is required");
        }
        Approval approval = pending(approvalId);
        WorkOrder wo = workOrders.findById(approval.getWorkOrderId())
                .orElseThrow(() -> new NotFoundException("Work order " + approval.getWorkOrderId() + " not found"));
        approval.setDecision("REJECTED");
        approval.setReason(reason.trim());
        approval.setApproverEmail(approverEmail);
        approval.setDecidedAt(LocalDateTime.now(clock));
        approvals.save(approval);

        wo.setStatus("REJECTED");
        wo.setUpdatedAt(LocalDateTime.now(clock));
        workOrders.save(wo);
        audit.record(WorkOrderService.ENTITY, wo.getId(), "REJECTED", approverEmail, reason.trim());
        notifications.workOrderRejected(wo, approverEmail, reason.trim());
        return approval;
    }

    public List<Approval> pendingFor(String approverEmail) {
        return approvals.findByApproverEmailAndDecisionOrderByRequestedAtAsc(approverEmail, PENDING);
    }

    public List<Approval> historyFor(Long workOrderId) {
        return approvals.findByWorkOrderIdOrderByApprovalLevelAsc(workOrderId);
    }

    private Approval pending(Long approvalId) {
        Approval approval = approvals.findById(approvalId)
                .orElseThrow(() -> new NotFoundException("Approval " + approvalId + " not found"));
        if (!PENDING.equals(approval.getDecision())) {
            throw new ConflictException("Approval " + approvalId + " is already " + approval.getDecision());
        }
        return approval;
    }

    private Approval openLevel(WorkOrder workOrder, int level) {
        Approval approval = new Approval();
        approval.setWorkOrderId(workOrder.getId());
        approval.setApprovalLevel(level);
        approval.setApproverEmail(routing.approverFor(workOrder, level));
        approval.setDecision(PENDING);
        approval.setRequestedAt(LocalDateTime.now(clock));
        Approval saved = approvals.save(approval);
        notifications.approvalRequested(workOrder, saved.getApproverEmail(), level);
        LOG.info("Level {} approval requested for {} from {}", level, workOrder.getOrderNumber(),
                saved.getApproverEmail());
        return saved;
    }
}
