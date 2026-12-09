package com.workorderhub.service;

import java.time.LocalDate;
import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

/**
 * Hands out work order numbers in the form WO-YYYY-NNNNN.
 */
@Service
public class WorkOrderNumberGenerator {

    static final String PREFIX = "WO-";

    private final JdbcTemplate jdbc;

    public WorkOrderNumberGenerator(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public synchronized String next(LocalDate today) {
        List<String> last = jdbc.queryForList(
                "SELECT order_number FROM work_orders WHERE order_number IS NOT NULL ORDER BY id DESC LIMIT 1",
                String.class);
        int sequence = last.isEmpty() ? 1 : parseSequence(last.get(0)) + 1;
        return format(today.getYear(), sequence);
    }

    static String format(int year, int sequence) {
        return PREFIX + year + "-" + String.format("%05d", sequence);
    }

    static int parseSequence(String orderNumber) {
        int dash = orderNumber.lastIndexOf('-');
        if (dash < 0) {
            return 0;
        }
        try {
            return Integer.parseInt(orderNumber.substring(dash + 1));
        } catch (NumberFormatException ex) {
            return 0;
        }
    }
}
