package com.workorderhub.service;

import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;

import com.workorderhub.dto.WorkOrderDto;
import com.workorderhub.exception.ValidationException;
import com.workorderhub.repository.SiteRepository;
import com.workorderhub.repository.TechnicianRepository;
import com.workorderhub.repository.WorkOrderRepository;
import java.math.BigDecimal;
import java.time.Clock;
import org.junit.jupiter.api.Test;

class WorkOrderServiceValidationTest {

    private final WorkOrderService service = new WorkOrderService(mock(WorkOrderRepository.class),
            mock(SiteRepository.class), mock(TechnicianRepository.class), mock(WorkOrderNumberGenerator.class),
            mock(SlaService.class), mock(ApprovalService.class), mock(AuditService.class),
            mock(NotificationService.class), Clock.systemUTC());

    private static WorkOrderDto valid() {
        WorkOrderDto dto = new WorkOrderDto();
        dto.setSiteId(1L);
        dto.setPriority("HIGH");
        dto.setCategory("HVAC");
        dto.setDescription("Air handling unit on level 3 is tripping");
        dto.setEstimatedCost(new BigDecimal("420.00"));
        return dto;
    }

    @Test
    void validRequestPasses() {
        service.validate(valid());
    }

    @Test
    void missingFieldsAreAllReported() {
        WorkOrderDto dto = new WorkOrderDto();
        ValidationException ex = assertThrows(ValidationException.class, () -> service.validate(dto));
        assertTrue(ex.getProblems().size() >= 4);
    }

    @Test
    void negativeCostRejected() {
        WorkOrderDto dto = valid();
        dto.setEstimatedCost(new BigDecimal("-1"));
        assertThrows(ValidationException.class, () -> service.validate(dto));
    }
}
