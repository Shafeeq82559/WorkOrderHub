package com.workorderhub.events;

import java.time.LocalDateTime;
import java.util.Objects;

/**
 * Published when work order completed.
 */
public final class WorkOrderCompletedEvent implements DomainEvent {

    private final Long entityId;
    private final String reference;
    private final String actor;
    private final LocalDateTime occurredAt;

    public WorkOrderCompletedEvent(Long entityId, String reference, String actor, LocalDateTime occurredAt) {
        this.entityId = Objects.requireNonNull(entityId, "entityId");
        this.reference = reference;
        this.actor = actor == null ? "system" : actor;
        this.occurredAt = Objects.requireNonNull(occurredAt, "occurredAt");
    }

    @Override
    public String type() {
        return "WORK_ORDER_COMPLETED";
    }

    @Override
    public Long entityId() {
        return entityId;
    }

    public String reference() {
        return reference;
    }

    @Override
    public String actor() {
        return actor;
    }

    @Override
    public LocalDateTime occurredAt() {
        return occurredAt;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof WorkOrderCompletedEvent)) {
            return false;
        }
        WorkOrderCompletedEvent other = (WorkOrderCompletedEvent) o;
        return entityId.equals(other.entityId) && occurredAt.equals(other.occurredAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(entityId, occurredAt);
    }

    @Override
    public String toString() {
        return type() + "[" + entityId + ", " + reference + ", " + actor + ", " + occurredAt + "]";
    }
}
