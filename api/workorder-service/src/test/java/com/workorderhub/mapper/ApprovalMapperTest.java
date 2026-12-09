package com.workorderhub.mapper;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import com.workorderhub.domain.Approval;
import com.workorderhub.dto.ApprovalDto;
import org.junit.jupiter.api.Test;

class ApprovalMapperTest {

    @Test
    void roundTripKeepsFields() {
        Approval entity = new Approval();
        entity.setId(5L);
        entity.setWorkOrderId(7L);
        entity.setApprovalLevel(3);
        entity.setApproverEmail("approverEmail-value");
        entity.setDecision("decision-value");
        entity.setReason("reason-value");
        entity.setRequestedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setDecidedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setDelegatedFrom("delegatedFrom-value");
        entity.setDueBy(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setReminderSentAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setEscalatedTo("escalatedTo-value");
        entity.setChannel("channel-value");
        entity.setCreatedBy("createdBy-value");
        entity.setUpdatedBy("updatedBy-value");
        entity.setLastModifiedAt(java.time.LocalDateTime.of(2026, 3, 4, 10, 30));
        entity.setVersionNo(7L);
        entity.setSourceSystem("sourceSystem-value");
        entity.setExternalRef("externalRef-value");
        entity.setTenantCode("tenantCode-value");
        ApprovalDto dto = ApprovalMapper.toDto(entity);
        Approval back = ApprovalMapper.toEntity(dto);
        assertEquals(5L, back.getId());
        assertEquals(entity.getWorkOrderId(), back.getWorkOrderId());
    }

    @Test
    void nullStaysNull() {
        assertNull(ApprovalMapper.toDto(null));
        assertNull(ApprovalMapper.toEntity(null));
    }
}
