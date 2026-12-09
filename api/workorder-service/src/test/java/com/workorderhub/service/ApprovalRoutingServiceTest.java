package com.workorderhub.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;

import java.math.BigDecimal;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;

class ApprovalRoutingServiceTest {

    private final ApprovalRoutingService routing = new ApprovalRoutingService(mock(JdbcTemplate.class), "fin@x.test");

    @Test
    void smallJobsNeedOneLevel() {
        assertEquals(1, routing.levelsRequired(new BigDecimal("750.00")));
    }

    @Test
    void largeJobsNeedTwoLevels() {
        assertEquals(2, routing.levelsRequired(new BigDecimal("25000.00")));
    }

    @Test
    void missingCostNeedsOneLevel() {
        assertEquals(1, routing.levelsRequired(null));
    }
}
