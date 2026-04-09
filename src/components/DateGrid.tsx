/**
 * DateGrid Component
 * Renders the calendar grid with all date cells and weekday headers
 */

import React, { useMemo } from "react";
import {
  generateCalendarGrid,
  getWeekdayName,
  isInRange,
  isBoundaryDate,
  isSameDay,
} from "../utils/dates";
import { DateCell } from "./DateCell";

interface DateGateProps {
  year: number;
  month: number;
  selectedStart: Date | null;
  selectedEnd: Date | null;
  hoverDate: Date | null;
  accentColor: string;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

/**
 * Renders the complete calendar grid with date cells arranged in weeks
 * Handles range highlighting, hover previews, and boundary date styling
 */
export const DateGrid: React.FC<DateGateProps> = ({
  year,
  month,
  selectedStart,
  selectedEnd,
  hoverDate,
  accentColor,
  onDateClick,
  onDateHover,
}) => {
  const grid = useMemo(() => generateCalendarGrid(year, month), [year, month]);

  const weekdays = Array.from({ length: 7 }, (_, i) => getWeekdayName(i));

  const getDayData = (dayNumber: number) => {
    const isCurrentMonth = dayNumber > 0;
    let dateObj: Date;

    if (isCurrentMonth) {
      dateObj = new Date(year, month, dayNumber);
    } else if (dayNumber < 0 && dayNumber > -1000) {
      // Previous month
      const prevMonth = month === 0 ? 11 : month - 1;
      const prevYear = month === 0 ? year - 1 : year;
      const daysInPrevMonth = new Date(prevYear, prevMonth + 1, 0).getDate();
      dateObj = new Date(prevYear, prevMonth, daysInPrevMonth + dayNumber + 1);
    } else {
      // Next month
      const nextMonth = month === 11 ? 0 : month + 1;
      const nextYear = month === 11 ? year + 1 : year;
      dateObj = new Date(nextYear, nextMonth, Math.abs(dayNumber) - 1000);
    }

    const isInRangeState = isInRange(dateObj, selectedStart, selectedEnd);
    const isBoundary = isBoundaryDate(dateObj, selectedStart, selectedEnd);
    const isStart = selectedStart ? isSameDay(dateObj, selectedStart) : false;
    const isEnd = selectedEnd ? isSameDay(dateObj, selectedEnd) : false;

    // Hover preview range
    let isHoverState = false;
    if (hoverDate && selectedStart && !selectedEnd) {
      isHoverState = isInRange(dateObj, selectedStart, hoverDate);
    }

    return {
      date: dateObj,
      isCurrentMonth,
      isInRangeState,
      isBoundary,
      isStart,
      isEnd,
      isHoverState,
    };
  };

  return (
    <div className="space-y-1.5">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-0 mb-2">
        {weekdays.map((day, idx) => (
          <div
            key={day}
            className={`text-center text-sm font-bold py-1 border-b-2 ${
              idx >= 5 ? "text-blue-600" : "text-gray-900"
            }`}
            style={{ borderColor: idx >= 5 ? "#2563eb" : accentColor }}
          >
            {day.slice(0, 3).toUpperCase()}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1">
        {grid.map((dayNumber, index) => {
          if (dayNumber === null) return null;
          const data = getDayData(dayNumber);
          const dayOfWeek = index % 7;
          return (
            <DateCell
              key={`${dayNumber}-${index}`}
              date={data.date}
              dayOfWeek={dayOfWeek}
              isCurrentMonth={data.isCurrentMonth}
              isSelected={data.isBoundary}
              isStartDate={data.isStart}
              isEndDate={data.isEnd}
              isInRange={data.isInRangeState}
              isHover={data.isHoverState}
              accentColor={accentColor}
              onDateClick={onDateClick}
              onDateHover={onDateHover}
            />
          );
        })}
      </div>
    </div>
  );
};
