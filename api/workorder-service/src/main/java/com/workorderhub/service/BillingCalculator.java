package com.workorderhub.service;

import com.workorderhub.domain.PartUsage;
import com.workorderhub.domain.TimeEntry;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import org.springframework.stereotype.Component;

/**
 * Works out the money on an invoice: labour, parts, call-out fee and tax.
 */
@Component
public class BillingCalculator {

    static final BigDecimal TAX_RATE = new BigDecimal("0.20");

    public Totals calculate(List<TimeEntry> timeEntries, BigDecimal hourlyRate, List<PartUsage> parts,
                            BigDecimal calloutFee) {
        BigDecimal hours = BigDecimal.ZERO;
        for (TimeEntry entry : timeEntries) {
            if (entry.getHours() != null) {
                hours = hours.add(entry.getHours());
            }
        }
        BigDecimal labour = money(hours.multiply(nz(hourlyRate)));

        BigDecimal partsTotal = BigDecimal.ZERO;
        for (PartUsage usage : parts) {
            partsTotal = partsTotal.add(nz(usage.getUnitPrice()).multiply(BigDecimal.valueOf(usage.getQuantity())));
        }
        partsTotal = money(partsTotal);

        BigDecimal callout = money(nz(calloutFee));
        BigDecimal net = labour.add(partsTotal).add(callout);
        BigDecimal tax = money(net.multiply(TAX_RATE));
        return new Totals(hours, labour, partsTotal, callout, tax, net.add(tax));
    }

    static BigDecimal money(BigDecimal value) {
        return value.setScale(2, RoundingMode.HALF_UP);
    }

    private static BigDecimal nz(BigDecimal value) {
        return value == null ? BigDecimal.ZERO : value;
    }

    /** Result of {@link #calculate}. All amounts are rounded to pennies. */
    public record Totals(BigDecimal hours, BigDecimal labour, BigDecimal parts, BigDecimal callout, BigDecimal tax,
                         BigDecimal grandTotal) {
    }
}
