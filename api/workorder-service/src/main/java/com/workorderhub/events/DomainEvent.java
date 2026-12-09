package com.workorderhub.events;

import java.time.LocalDateTime;

/**
 * Something that happened in the domain, published after the transaction commits.
 */
public interface DomainEvent {

    String type();

    Long entityId();

    String actor();

    LocalDateTime occurredAt();
}
