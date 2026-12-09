package com.workorderhub.util;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

/**
 * Small CSV writer/reader used by server-side reports and invoice downloads (RFC 4180 quoting).
 */
public final class CsvHelper {

    public static final String LINE_END = "\r\n";
    private static final DateTimeFormatter DATE = DateTimeFormatter.ISO_LOCAL_DATE;
    private static final DateTimeFormatter DATE_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    private CsvHelper() {
    }

    public static String toCsv(List<String> headers, List<List<Object>> rows) {
        StringBuilder out = new StringBuilder();
        appendRow(out, new ArrayList<>(headers));
        for (List<Object> row : rows) {
            appendRow(out, row);
        }
        return out.toString();
    }

    public static void appendRow(StringBuilder out, List<?> cells) {
        for (int i = 0; i < cells.size(); i++) {
            if (i > 0) {
                out.append(',');
            }
            out.append(escape(format(cells.get(i))));
        }
        out.append(LINE_END);
    }

    public static String format(Object value) {
        if (value == null) {
            return "";
        }
        if (value instanceof BigDecimal) {
            return ((BigDecimal) value).toPlainString();
        }
        if (value instanceof LocalDateTime) {
            return ((LocalDateTime) value).format(DATE_TIME);
        }
        if (value instanceof LocalDate) {
            return ((LocalDate) value).format(DATE);
        }
        return value.toString();
    }

    public static String escape(String value) {
        if (value == null) {
            return "";
        }
        String guarded = guardFormula(value);
        boolean needsQuotes = guarded.indexOf(',') >= 0 || guarded.indexOf('"') >= 0
                || guarded.indexOf('\n') >= 0 || guarded.indexOf('\r') >= 0;
        if (!needsQuotes) {
            return guarded;
        }
        return '"' + guarded.replace("\"", "\"\"") + '"';
    }

    /** Stops spreadsheet apps from running cell text as a formula. */
    static String guardFormula(String value) {
        if (value.isEmpty()) {
            return value;
        }
        char first = value.charAt(0);
        if (first == '=' || first == '+' || first == '-' || first == '@') {
            if (looksNumeric(value)) {
                return value;
            }
            return "'" + value;
        }
        return value;
    }

    private static boolean looksNumeric(String value) {
        try {
            new BigDecimal(value);
            return true;
        } catch (NumberFormatException ex) {
            return false;
        }
    }

    public static List<List<String>> parse(String text) {
        List<List<String>> rows = new ArrayList<>();
        List<String> row = new ArrayList<>();
        StringBuilder cell = new StringBuilder();
        boolean quoted = false;
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (quoted) {
                if (c == '"') {
                    if (i + 1 < text.length() && text.charAt(i + 1) == '"') {
                        cell.append('"');
                        i++;
                    } else {
                        quoted = false;
                    }
                } else {
                    cell.append(c);
                }
                continue;
            }
            if (c == '"') {
                quoted = true;
            } else if (c == ',') {
                row.add(cell.toString());
                cell.setLength(0);
            } else if (c == '\n' || c == '\r') {
                if (c == '\r' && i + 1 < text.length() && text.charAt(i + 1) == '\n') {
                    i++;
                }
                row.add(cell.toString());
                cell.setLength(0);
                rows.add(row);
                row = new ArrayList<>();
            } else {
                cell.append(c);
            }
        }
        if (cell.length() > 0 || !row.isEmpty()) {
            row.add(cell.toString());
            rows.add(row);
        }
        return rows;
    }

    public static String fileName(String prefix, LocalDate from, LocalDate to) {
        return prefix + "_" + from.format(DATE) + "_to_" + to.format(DATE) + ".csv";
    }

    // ---- typed column helpers used by the report exports

    public static String formatMoney(BigDecimal value) {
        if (value == null) {
            return "";
        }
        return value.setScale(2, java.math.RoundingMode.HALF_UP).toPlainString();
    }

    public static List<String> formatMoneyColumn(List<BigDecimal> values) {
        List<String> out = new ArrayList<>();
        for (BigDecimal value : values) {
            out.add(formatMoney(value));
        }
        return out;
    }

    public static String formatPercent(BigDecimal value) {
        if (value == null) {
            return "";
        }
        return value.multiply(BigDecimal.valueOf(100)).setScale(1, java.math.RoundingMode.HALF_UP).toPlainString() + "%";
    }

    public static List<String> formatPercentColumn(List<BigDecimal> values) {
        List<String> out = new ArrayList<>();
        for (BigDecimal value : values) {
            out.add(formatPercent(value));
        }
        return out;
    }

    public static String formatHours(BigDecimal value) {
        if (value == null) {
            return "";
        }
        return value.setScale(2, java.math.RoundingMode.HALF_UP).toPlainString() + " h";
    }

    public static List<String> formatHoursColumn(List<BigDecimal> values) {
        List<String> out = new ArrayList<>();
        for (BigDecimal value : values) {
            out.add(formatHours(value));
        }
        return out;
    }

    public static String formatQuantity(BigDecimal value) {
        if (value == null) {
            return "";
        }
        return value.stripTrailingZeros().toPlainString();
    }

    public static List<String> formatQuantityColumn(List<BigDecimal> values) {
        List<String> out = new ArrayList<>();
        for (BigDecimal value : values) {
            out.add(formatQuantity(value));
        }
        return out;
    }

    /** Pads short rows and trims long ones so every row has {@code width} cells. */
    public static List<List<String>> normaliseWidth(List<List<String>> rows, int width) {
        List<List<String>> out = new ArrayList<>();
        for (List<String> row : rows) {
            List<String> copy = new ArrayList<>(row.subList(0, Math.min(row.size(), width)));
            while (copy.size() < width) {
                copy.add("");
            }
            out.add(copy);
        }
        return out;
    }

    /** Finds a header case-insensitively; -1 when missing. */
    public static int columnIndex(List<String> headers, String name) {
        for (int i = 0; i < headers.size(); i++) {
            if (headers.get(i).trim().equalsIgnoreCase(name.trim())) {
                return i;
            }
        }
        return -1;
    }

    /** Reads a column from parsed rows (first row is the header). */
    public static List<String> column(List<List<String>> rows, String name) {
        List<String> out = new ArrayList<>();
        if (rows.isEmpty()) {
            return out;
        }
        int idx = columnIndex(rows.get(0), name);
        if (idx < 0) {
            throw new IllegalArgumentException("No column " + name);
        }
        for (List<String> row : rows.subList(1, rows.size())) {
            out.add(idx < row.size() ? row.get(idx) : "");
        }
        return out;
    }

    /** Joins two CSV texts with the same header into one. */
    public static String concat(String first, String second) {
        if (first == null || first.isEmpty()) {
            return second == null ? "" : second;
        }
        if (second == null || second.isEmpty()) {
            return first;
        }
        int firstLineEnd = second.indexOf(LINE_END);
        return first + (firstLineEnd < 0 ? "" : second.substring(firstLineEnd + LINE_END.length()));
    }

    /** Byte-order mark that makes older Excel versions read UTF-8 correctly. */
    public static String withBom(String csv) {
        return "\uFEFF" + csv;
    }
}
