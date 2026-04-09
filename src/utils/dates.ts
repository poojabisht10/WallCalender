/**
 * Date utility functions for calendar operations
 */

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

export const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};

export const getMonthName = (month: number): string => {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return months[month];
};

export const getWeekdayName = (day: number): string => {
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return weekdays[day];
};

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

export const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

export const isInRange = (
  date: Date,
  start: Date | null,
  end: Date | null,
): boolean => {
  if (!start || !end) return false;
  const [earlier, later] = start <= end ? [start, end] : [end, start];
  return date >= earlier && date <= later;
};

export const isBoundaryDate = (
  date: Date,
  start: Date | null,
  end: Date | null,
): boolean => {
  return !!(start && isSameDay(date, start)) || !!(end && isSameDay(date, end));
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split("T")[0];
};

export const parseDate = (dateString: string): Date => {
  return new Date(dateString + "T00:00:00");
};

export const generateCalendarGrid = (year: number, month: number) => {
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInMonth = getDaysInMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month - 1);

  const grid: (number | null)[] = [];

  // Previous month's days (greyed out)
  for (let i = firstDay - 1; i >= 0; i--) {
    grid.push(-(daysInPrevMonth - i));
  }

  // Current month's days
  for (let i = 1; i <= daysInMonth; i++) {
    grid.push(i);
  }

  // Next month's days (greyed out)
  const remaining = 42 - grid.length; // 6 rows × 7 days
  for (let i = 1; i <= remaining; i++) {
    grid.push(-(1000 + i)); // Negative to indicate next month
  }

  return grid;
};

export const getPreviousMonth = (
  year: number,
  month: number,
): [number, number] => {
  if (month === 0) {
    return [year - 1, 11];
  }
  return [year, month - 1];
};

export const getNextMonth = (year: number, month: number): [number, number] => {
  if (month === 11) {
    return [year + 1, 0];
  }
  return [year, month + 1];
};
