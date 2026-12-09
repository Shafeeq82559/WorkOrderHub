package com.workorderhub.service;

import com.workorderhub.domain.AuditEvent;
import com.workorderhub.repository.AuditEventRepository;
import java.time.Clock;
import java.time.LocalDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Writes the audit history shown on the work order details screen.
 */
@Service
public class AuditService {

    private static final Logger LOG = LoggerFactory.getLogger(AuditService.class);
    private static final int MAX_DETAIL = 3900;

    private final AuditEventRepository repository;
    private final Clock clock;

    public AuditService(AuditEventRepository repository, Clock clock) {
        this.repository = repository;
        this.clock = clock;
    }

    public AuditEvent record(String entityType, Long entityId, String action, String actor, String detail) {
        AuditEvent event = new AuditEvent();
        event.setEntityType(entityType);
        event.setEntityId(entityId);
        event.setAction(action);
        event.setActor(actor == null ? "system" : actor);
        event.setDetail(trim(detail));
        event.setOccurredAt(LocalDateTime.now(clock));
        AuditEvent saved = repository.save(event);
        LOG.debug("Audit {} {} {} by {}", entityType, entityId, action, event.getActor());
        return saved;
    }

    public List<AuditEvent> history(String entityType, Long entityId) {
        return repository.findByEntityTypeAndEntityIdOrderByOccurredAtAsc(entityType, entityId);
    }

    private static String trim(String detail) {
        if (detail == null) {
            return null;
        }
        return detail.length() > MAX_DETAIL ? detail.substring(0, MAX_DETAIL) : detail;
    }
}
