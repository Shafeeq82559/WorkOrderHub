package com.workorderhub.validation;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.workorderhub.domain.Site;
import org.junit.jupiter.api.Test;

class SiteValidatorTest {

    private final SiteValidator validator = new SiteValidator();

    @Test
    void emptyRecordIsValid() {
        assertTrue(validator.isValid(new Site()));
    }

    @Test
    void nullIsReported() {
        assertFalse(validator.problems(null).isEmpty());
    }
}
