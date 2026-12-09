package com.workorderhub.util;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Set;
import org.junit.jupiter.api.Test;

class WorkflowDateHelperTest {

    @Test
    void weekendIsNotBusinessDay() {
        assertFalse(WorkflowDateHelper.isBusinessDay(LocalDate.of(2026, 3, 7), Set.of()));
    }

    @Test
    void holidaySkipped() {
        LocalDate mon = LocalDate.of(2026, 3, 9);
        assertEquals(LocalDate.of(2026, 3, 10), WorkflowDateHelper.nextBusinessDay(LocalDate.of(2026, 3, 6), Set.of(mon)));
    }

    @Test
    void businessHoursRollOverNight() {
        LocalDateTime due = WorkflowDateHelper.addBusinessHours(LocalDateTime.of(2026, 3, 2, 17, 0), 3, Set.of());
        assertEquals(LocalDateTime.of(2026, 3, 3, 10, 0), due);
    }

    @Test
    void fiscalQuarters() {
        assertEquals(LocalDate.of(2026, 4, 1), WorkflowDateHelper.fiscalQuarter1Start(2026));
        assertEquals(LocalDate.of(2027, 3, 31), WorkflowDateHelper.fiscalQuarter4End(2026));
    }
}
