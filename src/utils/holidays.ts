/**
 * Public holiday definitions and utilities
 */

export interface Holiday {
  date: string; // "MM-DD" format
  name: string;
  type: "international" | "us" | "india";
}

const US_HOLIDAYS: Holiday[] = [
  { date: "01-01", name: "New Year's Day", type: "international" },
  { date: "02-14", name: "Valentine's Day", type: "international" },
  { date: "03-17", name: "St. Patrick's Day", type: "us" },
  { date: "07-04", name: "Independence Day", type: "us" },
  { date: "10-31", name: "Halloween", type: "international" },
  { date: "11-11", name: "Veterans Day", type: "us" },
  { date: "12-25", name: "Christmas", type: "international" },
  { date: "12-26", name: "Boxing Day", type: "international" },
];

const INDIA_HOLIDAYS: Holiday[] = [
  { date: "01-26", name: "Republic Day", type: "india" },
  { date: "03-08", name: "International Women's Day", type: "international" },
  { date: "03-29", name: "Holi", type: "india" },
  { date: "08-15", name: "Independence Day", type: "india" },
  { date: "10-02", name: "Gandhi Jayanti", type: "india" },
  { date: "11-01", name: "Diwali", type: "india" },
  { date: "12-25", name: "Christmas", type: "international" },
];

export const getAllHolidays = (): Holiday[] => {
  return [...US_HOLIDAYS, ...INDIA_HOLIDAYS];
};

export const getHolidayForDate = (
  year: number,
  month: number,
  day: number,
): Holiday | undefined => {
  const dateStr = `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  return getAllHolidays().find((holiday) => holiday.date === dateStr);
};

export const getHolidaysForMonth = (
  year: number,
  month: number,
): Map<number, Holiday> => {
  const holidays = new Map<number, Holiday>();
  const holidays_list = getAllHolidays();

  for (let day = 1; day <= 31; day++) {
    const dateStr = `${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const holiday = holidays_list.find((h) => h.date === dateStr);
    if (holiday) {
      holidays.set(day, holiday);
    }
  }

  return holidays;
};
