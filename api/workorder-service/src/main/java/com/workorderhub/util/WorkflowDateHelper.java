package com.workorderhub.util;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.time.temporal.ChronoUnit;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/**
 * Date and time rules shared by SLAs, scheduling, approvals and reports.
 * Business hours are 08:00-18:00, Monday to Friday, excluding the region's holidays.
 */
public final class WorkflowDateHelper {

    public static final LocalTime DAY_START = LocalTime.of(8, 0);
    public static final LocalTime DAY_END = LocalTime.of(18, 0);
    public static final int HOURS_PER_DAY = 10;

    private WorkflowDateHelper() {
    }

    public static boolean isBusinessDay(LocalDate day, Set<LocalDate> holidays) {
        DayOfWeek dow = day.getDayOfWeek();
        if (dow == DayOfWeek.SATURDAY || dow == DayOfWeek.SUNDAY) {
            return false;
        }
        return holidays == null || !holidays.contains(day);
    }

    /** Adds business hours, skipping nights, weekends and holidays. */
    public static LocalDateTime addBusinessHours(LocalDateTime start, int hours, Set<LocalDate> holidays) {
        LocalDateTime cursor = alignToBusinessTime(start, holidays);
        long minutesLeft = hours * 60L;
        while (minutesLeft > 0) {
            LocalDateTime endOfDay = cursor.toLocalDate().atTime(DAY_END);
            long available = ChronoUnit.MINUTES.between(cursor, endOfDay);
            if (minutesLeft <= available) {
                return cursor.plusMinutes(minutesLeft);
            }
            minutesLeft -= available;
            cursor = alignToBusinessTime(nextBusinessDay(cursor.toLocalDate(), holidays).atTime(DAY_START), holidays);
        }
        return cursor;
    }

    public static LocalDateTime alignToBusinessTime(LocalDateTime t, Set<LocalDate> holidays) {
        LocalDate day = t.toLocalDate();
        if (!isBusinessDay(day, holidays)) {
            return nextBusinessDay(day, holidays).atTime(DAY_START);
        }
        if (t.toLocalTime().isBefore(DAY_START)) {
            return day.atTime(DAY_START);
        }
        if (!t.toLocalTime().isBefore(DAY_END)) {
            return nextBusinessDay(day, holidays).atTime(DAY_START);
        }
        return t;
    }

    public static LocalDate nextBusinessDay(LocalDate day, Set<LocalDate> holidays) {
        LocalDate d = day.plusDays(1);
        while (!isBusinessDay(d, holidays)) {
            d = d.plusDays(1);
        }
        return d;
    }

    public static LocalDate previousBusinessDay(LocalDate day, Set<LocalDate> holidays) {
        LocalDate d = day.minusDays(1);
        while (!isBusinessDay(d, holidays)) {
            d = d.minusDays(1);
        }
        return d;
    }

    public static int businessDaysBetween(LocalDate from, LocalDate to, Set<LocalDate> holidays) {
        int n = 0;
        LocalDate d = from;
        while (d.isBefore(to)) {
            if (isBusinessDay(d, holidays)) {
                n++;
            }
            d = d.plusDays(1);
        }
        return n;
    }

    public static long ageInDays(LocalDateTime since, LocalDateTime now) {
        return ChronoUnit.DAYS.between(since.toLocalDate(), now.toLocalDate());
    }

    public static LocalDate firstDayOfMonth(YearMonth month) {
        return month.atDay(1);
    }

    public static LocalDate lastDayOfMonth(YearMonth month) {
        return month.atEndOfMonth();
    }

    public static List<LocalDate> businessDaysInMonth(YearMonth month, Set<LocalDate> holidays) {
        List<LocalDate> out = new ArrayList<>();
        for (LocalDate d = month.atDay(1); !d.isAfter(month.atEndOfMonth()); d = d.plusDays(1)) {
            if (isBusinessDay(d, holidays)) {
                out.add(d);
            }
        }
        return out;
    }

    public static LocalDate startOfWeek(LocalDate day) {
        return day.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
    }

    public static LocalDate endOfWeek(LocalDate day) {
        return day.with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY));
    }

    public static boolean isSameWeek(LocalDate a, LocalDate b) {
        return startOfWeek(a).equals(startOfWeek(b));
    }

    public static LocalDate startOfFortnight(LocalDate day) {
        return day.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
    }

    public static LocalDate endOfFortnight(LocalDate day) {
        return day.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY)).plusDays(13);
    }

    public static boolean isSameFortnight(LocalDate a, LocalDate b) {
        return startOfFortnight(a).equals(startOfFortnight(b));
    }

    public static LocalDate startOfMonth(LocalDate day) {
        return day.with(TemporalAdjusters.firstDayOfMonth());
    }

    public static LocalDate endOfMonth(LocalDate day) {
        return day.with(TemporalAdjusters.lastDayOfMonth());
    }

    public static boolean isSameMonth(LocalDate a, LocalDate b) {
        return startOfMonth(a).equals(startOfMonth(b));
    }

    public static LocalDate startOfYear(LocalDate day) {
        return day.with(TemporalAdjusters.firstDayOfYear());
    }

    public static LocalDate endOfYear(LocalDate day) {
        return day.with(TemporalAdjusters.lastDayOfYear());
    }

    public static boolean isSameYear(LocalDate a, LocalDate b) {
        return startOfYear(a).equals(startOfYear(b));
    }

    /** Fiscal quarter 1 (fiscal year starts in April). */
    public static LocalDate fiscalQuarter1Start(int fiscalYear) {
        return LocalDate.of(fiscalYear, 4, 1);
    }

    public static LocalDate fiscalQuarter1End(int fiscalYear) {
        return fiscalQuarter1Start(fiscalYear).plusMonths(3).minusDays(1);
    }

    public static boolean inFiscalQuarter1(LocalDate day, int fiscalYear) {
        return !day.isBefore(fiscalQuarter1Start(fiscalYear)) && !day.isAfter(fiscalQuarter1End(fiscalYear));
    }

    /** Fiscal quarter 2 (fiscal year starts in April). */
    public static LocalDate fiscalQuarter2Start(int fiscalYear) {
        return LocalDate.of(fiscalYear, 7, 1);
    }

    public static LocalDate fiscalQuarter2End(int fiscalYear) {
        return fiscalQuarter2Start(fiscalYear).plusMonths(3).minusDays(1);
    }

    public static boolean inFiscalQuarter2(LocalDate day, int fiscalYear) {
        return !day.isBefore(fiscalQuarter2Start(fiscalYear)) && !day.isAfter(fiscalQuarter2End(fiscalYear));
    }

    /** Fiscal quarter 3 (fiscal year starts in April). */
    public static LocalDate fiscalQuarter3Start(int fiscalYear) {
        return LocalDate.of(fiscalYear, 10, 1);
    }

    public static LocalDate fiscalQuarter3End(int fiscalYear) {
        return fiscalQuarter3Start(fiscalYear).plusMonths(3).minusDays(1);
    }

    public static boolean inFiscalQuarter3(LocalDate day, int fiscalYear) {
        return !day.isBefore(fiscalQuarter3Start(fiscalYear)) && !day.isAfter(fiscalQuarter3End(fiscalYear));
    }

    /** Fiscal quarter 4 (fiscal year starts in April). */
    public static LocalDate fiscalQuarter4Start(int fiscalYear) {
        return LocalDate.of(fiscalYear + 1, 1, 1);
    }

    public static LocalDate fiscalQuarter4End(int fiscalYear) {
        return fiscalQuarter4Start(fiscalYear).plusMonths(3).minusDays(1);
    }

    public static boolean inFiscalQuarter4(LocalDate day, int fiscalYear) {
        return !day.isBefore(fiscalQuarter4Start(fiscalYear)) && !day.isAfter(fiscalQuarter4End(fiscalYear));
    }

    /** Early shift: 06:00-14:00. */
    public static boolean inEarlyShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(6, 0)) && t.isBefore(LocalTime.of(14, 0));
    }

    public static LocalDateTime nextEarlyShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(6, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilEarlyShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(14, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Day shift: 08:00-18:00. */
    public static boolean inDayShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(8, 0)) && t.isBefore(LocalTime.of(18, 0));
    }

    public static LocalDateTime nextDayShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(8, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilDayShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(18, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Late shift: 14:00-22:00. */
    public static boolean inLateShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(14, 0)) && t.isBefore(LocalTime.of(22, 0));
    }

    public static LocalDateTime nextLateShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(14, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilLateShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(22, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Night shift: 22:00-06:00. */
    public static boolean inNightShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(22, 0)) || t.isBefore(LocalTime.of(6, 0));
    }

    public static LocalDateTime nextNightShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(22, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilNightShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(6, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Weekend shift: 09:00-17:00. */
    public static boolean inWeekendShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(9, 0)) && t.isBefore(LocalTime.of(17, 0));
    }

    public static LocalDateTime nextWeekendShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(9, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilWeekendShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(17, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** OnCall shift: 18:00-08:00. */
    public static boolean inOnCallShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(18, 0)) || t.isBefore(LocalTime.of(8, 0));
    }

    public static LocalDateTime nextOnCallShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(18, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilOnCallShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(8, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Twilight shift: 16:00-22:00. */
    public static boolean inTwilightShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(16, 0)) && t.isBefore(LocalTime.of(22, 0));
    }

    public static LocalDateTime nextTwilightShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(16, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilTwilightShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(22, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Split shift: 07:00-11:00. */
    public static boolean inSplitShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(7, 0)) && t.isBefore(LocalTime.of(11, 0));
    }

    public static LocalDateTime nextSplitShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(7, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilSplitShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(11, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Retail shift: 10:00-20:00. */
    public static boolean inRetailShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(10, 0)) && t.isBefore(LocalTime.of(20, 0));
    }

    public static LocalDateTime nextRetailShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(10, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilRetailShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(20, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Office shift: 09:00-17:00. */
    public static boolean inOfficeShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(9, 0)) && t.isBefore(LocalTime.of(17, 0));
    }

    public static LocalDateTime nextOfficeShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(9, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilOfficeShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(17, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Hospital shift: 07:00-19:00. */
    public static boolean inHospitalShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(7, 0)) && t.isBefore(LocalTime.of(19, 0));
    }

    public static LocalDateTime nextHospitalShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(7, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilHospitalShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(19, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    /** Logistics shift: 05:00-13:00. */
    public static boolean inLogisticsShift(LocalDateTime when) {
        LocalTime t = when.toLocalTime();
        return !t.isBefore(LocalTime.of(5, 0)) && t.isBefore(LocalTime.of(13, 0));
    }

    public static LocalDateTime nextLogisticsShiftStart(LocalDateTime from) {
        LocalDateTime candidate = from.toLocalDate().atTime(5, 0);
        return candidate.isAfter(from) ? candidate : candidate.plusDays(1);
    }

    public static long minutesUntilLogisticsShiftEnds(LocalDateTime when) {
        LocalDateTime end = when.toLocalDate().atTime(13, 0);
        if (!end.isAfter(when)) {
            end = end.plusDays(1);
        }
        return ChronoUnit.MINUTES.between(when, end);
    }

    public static LocalDate add1BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 1) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan1Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 1;
    }

    public static LocalDate add2BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 2) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan2Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 2;
    }

    public static LocalDate add3BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 3) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan3Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 3;
    }

    public static LocalDate add4BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 4) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan4Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 4;
    }

    public static LocalDate add5BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 5) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan5Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 5;
    }

    public static LocalDate add6BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 6) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan6Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 6;
    }

    public static LocalDate add7BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 7) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan7Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 7;
    }

    public static LocalDate add8BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 8) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan8Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 8;
    }

    public static LocalDate add10BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 10) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan10Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 10;
    }

    public static LocalDate add12BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 12) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan12Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 12;
    }

    public static LocalDate add14BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 14) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan14Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 14;
    }

    public static LocalDate add15BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 15) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan15Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 15;
    }

    public static LocalDate add20BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 20) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan20Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 20;
    }

    public static LocalDate add21BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 21) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan21Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 21;
    }

    public static LocalDate add25BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 25) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan25Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 25;
    }

    public static LocalDate add28BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 28) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan28Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 28;
    }

    public static LocalDate add30BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 30) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan30Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 30;
    }

    public static LocalDate add35BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 35) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan35Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 35;
    }

    public static LocalDate add40BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 40) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan40Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 40;
    }

    public static LocalDate add45BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 45) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan45Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 45;
    }

    public static LocalDate add50BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 50) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan50Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 50;
    }

    public static LocalDate add56BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 56) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan56Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 56;
    }

    public static LocalDate add60BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 60) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan60Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 60;
    }

    public static LocalDate add75BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 75) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan75Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 75;
    }

    public static LocalDate add90BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 90) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan90Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 90;
    }

    public static LocalDate add120BusinessDays(LocalDate from, Set<LocalDate> holidays) {
        LocalDate d = from;
        int added = 0;
        while (added < 120) {
            d = d.plusDays(1);
            if (isBusinessDay(d, holidays)) {
                added++;
            }
        }
        return d;
    }

    public static boolean olderThan120Days(LocalDateTime since, LocalDateTime now) {
        return ageInDays(since, now) > 120;
    }

    public static List<YearMonth> last1Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 1 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last2Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 2 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last3Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 3 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last4Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 4 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last6Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 6 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last9Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 9 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last12Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 12 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last18Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 18 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last24Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 24 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }

    public static List<YearMonth> last36Months(YearMonth current) {
        List<YearMonth> out = new ArrayList<>();
        for (int i = 36 - 1; i >= 0; i--) {
            out.add(current.minusMonths(i));
        }
        return out;
    }
}
