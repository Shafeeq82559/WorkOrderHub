package com.workorderhub.validation;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.workorderhub.domain.CostCenter;
import org.junit.jupiter.api.Test;

class CostCenterValidatorTest {

    private final CostCenterValidator validator = new CostCenterValidator();

    @Test
    void emptyRecordIsValid() {
        assertTrue(validator.isValid(new CostCenter()));
    }

    @Test
    void nullIsReported() {
        assertFalse(validator.problems(null).isEmpty());
    }
}
