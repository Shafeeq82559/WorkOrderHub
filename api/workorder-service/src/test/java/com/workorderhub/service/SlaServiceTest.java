package com.workorderhub.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.time.Clock;
import java.time.LocalDateTime;
import java.util.Set;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

class SlaServiceTest {

    private SlaService sla;

    @BeforeEach
    void setUp() {
        HolidayService holidays = mock(HolidayService.class);
        when(holidays.datesFor(anyString())).thenReturn(Set.of());
        sla = new SlaService(holidays, Clock.systemUTC());
    }

    @Test
    void highPriorityUsesBusinessHours() {
        // Friday 16:00 + 8 business hours -> Monday 14:00
        LocalDateTime due = sla.responseDue("HIGH", LocalDateTime.of(2026, 3, 6, 16, 0), "NORTH");
        assertEquals(LocalDateTime.of(2026, 3, 9, 14, 0), due);
    }

    @Test
    void mediumPriorityWithinOneDay() {
        LocalDateTime due = sla.responseDue("MEDIUM", LocalDateTime.of(2026, 3, 2, 8, 0), "NORTH");
        assertEquals(LocalDateTime.of(2026, 3, 4, 12, 0), due);
    }

    @Test
    void unknownPriorityRejected() {
        assertThrows(IllegalArgumentException.class,
                () -> sla.responseDue("URGENT", LocalDateTime.of(2026, 3, 2, 8, 0), "NORTH"));
    }
}
