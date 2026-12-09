package com.workorderhub.validation;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.workorderhub.domain.Technician;
import org.junit.jupiter.api.Test;

class TechnicianValidatorTest {

    private final TechnicianValidator validator = new TechnicianValidator();

    @Test
    void emptyRecordIsValid() {
        assertTrue(validator.isValid(new Technician()));
    }

    @Test
    void nullIsReported() {
        assertFalse(validator.problems(null).isEmpty());
    }
}
