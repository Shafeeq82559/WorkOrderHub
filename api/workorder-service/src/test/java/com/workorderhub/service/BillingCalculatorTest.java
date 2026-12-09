package com.workorderhub.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.workorderhub.domain.PartUsage;
import com.workorderhub.domain.TimeEntry;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class BillingCalculatorTest {

    private final BillingCalculator calc = new BillingCalculator();

    private static TimeEntry hours(String h) {
        TimeEntry t = new TimeEntry();
        t.setWorkDate(LocalDate.of(2026, 3, 2));
        t.setHours(new BigDecimal(h));
        return t;
    }

    @Test
    void labourPartsCalloutAndTax() {
        PartUsage p = new PartUsage();
        p.setQuantity(2);
        p.setUnitPrice(new BigDecimal("12.50"));
        BillingCalculator.Totals t = calc.calculate(List.of(hours("3"), hours("1.5")), new BigDecimal("40.00"),
                List.of(p), new BigDecimal("45.00"));
        assertEquals(new BigDecimal("180.00"), t.labour());
        assertEquals(new BigDecimal("25.00"), t.parts());
        assertEquals(new BigDecimal("50.00"), t.tax());
        assertEquals(new BigDecimal("300.00"), t.grandTotal());
    }

    @Test
    void emptyWorkStillChargesCallout() {
        BillingCalculator.Totals t = calc.calculate(List.of(), new BigDecimal("40.00"), List.of(),
                new BigDecimal("45.00"));
        assertEquals(new BigDecimal("54.00"), t.grandTotal());
    }
}
