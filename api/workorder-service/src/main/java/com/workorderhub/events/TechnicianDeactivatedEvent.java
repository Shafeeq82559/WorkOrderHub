package com.workorderhub.events;

import java.time.LocalDateTime;
import java.util.Objects;

/**
 * Published when technician deactivated.
 */
public final class TechnicianDeactivatedEvent implements DomainEvent {

    private final Long entityId;
    private final String reference;
    private final String actor;
    private final LocalDateTime occurredAt;

    public TechnicianDeactivatedEvent(Long entityId, String reference, String actor, LocalDateTime occurredAt) {
        this.entityId = Objects.requireNonNull(entityId, "entityId");
        this.reference = reference;
        this.actor = actor == null ? "system" : actor;
        this.occurredAt = Objects.requireNonNull(occurredAt, "occurredAt");
    }

    @Override
    public String type() {
        return "TECHNICIAN_DEACTIVATED";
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
        if (!(o instanceof TechnicianDeactivatedEvent)) {
            return false;
        }
        TechnicianDeactivatedEvent other = (TechnicianDeactivatedEvent) o;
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
