package com.workorderhub.validation;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.workorderhub.domain.RateCard;
import org.junit.jupiter.api.Test;

class RateCardValidatorTest {

    private final RateCardValidator validator = new RateCardValidator();

    @Test
    void emptyRecordIsValid() {
        assertTrue(validator.isValid(new RateCard()));
    }

    @Test
    void nullIsReported() {
        assertFalse(validator.problems(null).isEmpty());
    }
}
