package com.workorderhub.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;

class WorkOrderNumberGeneratorTest {

    @Test
    void formatsWithYearAndPaddedSequence() {
        assertEquals("WO-2026-00042", WorkOrderNumberGenerator.format(2026, 42));
    }

    @Test
    void parsesSequence() {
        assertEquals(1234, WorkOrderNumberGenerator.parseSequence("WO-2025-01234"));
        assertEquals(0, WorkOrderNumberGenerator.parseSequence("garbage"));
    }
}
