package com.workorderhub.validation;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.workorderhub.domain.Asset;
import org.junit.jupiter.api.Test;

class AssetValidatorTest {

    private final AssetValidator validator = new AssetValidator();

    @Test
    void emptyRecordIsValid() {
        assertTrue(validator.isValid(new Asset()));
    }

    @Test
    void nullIsReported() {
        assertFalse(validator.problems(null).isEmpty());
    }
}
