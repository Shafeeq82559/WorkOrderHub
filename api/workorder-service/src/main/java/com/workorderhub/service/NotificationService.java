package com.workorderhub.service;

import com.workorderhub.domain.Notification;
import com.workorderhub.domain.WorkOrder;
import java.sql.Timestamp;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

/**
 * Queues in-app and e-mail notifications. A separate sender job picks up QUEUED rows.
 */
@Service
public class NotificationService {

    private static final Logger LOG = LoggerFactory.getLogger(NotificationService.class);
    static final String CHANNEL_EMAIL = "EMAIL";
    static final String CHANNEL_IN_APP = "IN_APP";

    private final JdbcTemplate jdbc;
    private final Clock clock;

    public NotificationService(JdbcTemplate jdbc, Clock clock) {
        this.jdbc = jdbc;
        this.clock = clock;
    }

    public void workOrderApproved(WorkOrder workOrder, String approverEmail) {
        String subject = "Work order " + workOrder.getOrderNumber() + " approved";
        String body = "Your work order " + workOrder.getOrderNumber() + " was approved by " + approverEmail + ".";
        queue(workOrder.getRequesterEmail(), CHANNEL_EMAIL, subject, body);
        queue(workOrder.getRequesterEmail(), CHANNEL_IN_APP, subject, body);
    }

    public void workOrderRejected(WorkOrder workOrder, String approverEmail, String reason) {
        String subject = "Work order " + workOrder.getOrderNumber() + " rejected";
        String body = "Your work order " + workOrder.getOrderNumber() + " was rejected by " + approverEmail
                + ". Reason: " + reason;
        queue(workOrder.getRequesterEmail(), CHANNEL_EMAIL, subject, body);
        queue(workOrder.getRequesterEmail(), CHANNEL_IN_APP, subject, body);
    }

    public void approvalRequested(WorkOrder workOrder, String approverEmail, int level) {
        String subject = "Approval needed: " + workOrder.getOrderNumber();
        String body = "Work order " + workOrder.getOrderNumber() + " needs your level " + level + " approval.";
        queue(approverEmail, CHANNEL_EMAIL, subject, body);
    }

    public void technicianAssigned(WorkOrder workOrder, String technicianEmail) {
        String subject = "New job: " + workOrder.getOrderNumber();
        String body = "You have been assigned work order " + workOrder.getOrderNumber() + ".";
        queue(technicianEmail, CHANNEL_IN_APP, subject, body);
    }

    public void slaBreached(WorkOrder workOrder, String supervisorEmail) {
        String subject = "SLA breached: " + workOrder.getOrderNumber();
        String body = "Work order " + workOrder.getOrderNumber() + " passed its response time.";
        queue(supervisorEmail, CHANNEL_EMAIL, subject, body);
    }

    public List<Notification> forRecipient(String email, int limit) {
        return jdbc.query(
                "SELECT id, recipient_email, channel, subject, body, status, created_at, sent_at FROM notifications "
                        + "WHERE recipient_email = ? AND channel = ? ORDER BY created_at DESC LIMIT ?",
                (rs, n) -> {
                    Notification x = new Notification();
                    x.setId(rs.getLong("id"));
                    x.setRecipientEmail(rs.getString("recipient_email"));
                    x.setChannel(rs.getString("channel"));
                    x.setSubject(rs.getString("subject"));
                    x.setBody(rs.getString("body"));
                    x.setStatus(rs.getString("status"));
                    Timestamp created = rs.getTimestamp("created_at");
                    x.setCreatedAt(created == null ? null : created.toLocalDateTime());
                    return x;
                },
                email, CHANNEL_IN_APP, limit);
    }

    void queue(String recipient, String channel, String subject, String body) {
        if (recipient == null || recipient.isBlank()) {
            LOG.warn("Notification '{}' dropped: no recipient", subject);
            return;
        }
        jdbc.update("INSERT INTO notifications (recipient_email, channel, subject, body, status, created_at) "
                        + "VALUES (?, ?, ?, ?, 'QUEUED', ?)",
                recipient, channel, subject, body, Timestamp.valueOf(LocalDateTime.now(clock)));
    }
}
