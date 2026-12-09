package com.workorderhub.util;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;
import java.util.List;
import org.junit.jupiter.api.Test;

class CsvHelperTest {

    @Test
    void quotesCommasAndQuotes() {
        assertEquals("\"a,b\"", CsvHelper.escape("a,b"));
        assertEquals("\"say \"\"hi\"\"\"", CsvHelper.escape("say \"hi\""));
    }

    @Test
    void guardsFormulas() {
        assertEquals("'=SUM(A1)", CsvHelper.escape("=SUM(A1)"));
        assertEquals("-12.5", CsvHelper.escape("-12.5"));
    }

    @Test
    void roundTrip() {
        String csv = CsvHelper.toCsv(List.of("A", "B"), List.of(List.of("x,y", new BigDecimal("1.50"))));
        List<List<String>> rows = CsvHelper.parse(csv);
        assertEquals(List.of("A", "B"), rows.get(0));
        assertEquals(List.of("x,y", "1.50"), rows.get(1));
    }
}
