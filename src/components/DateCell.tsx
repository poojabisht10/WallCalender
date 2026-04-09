/**
 * DateCell Component
 * Individual date cell in the calendar grid with selection and range logic
 */

import React, { useMemo } from "react";
import {
  isSameDay,
  isInRange,
  isBoundaryDate,
  isToday as checkToday,
} from "../utils/dates";
import { getHolidayForDate } from "../utils/holidays";
import { HolidayDot } from "./HolidayDot";

interface DateCellProps {
  date: Date;
  dayOfWeek: number; // 0-6 where 5=SAT, 6=SUN
  isCurrentMonth: boolean;
  isSelected: boolean;
  isStartDate: boolean;
  isEndDate: boolean;
  isInRange: boolean;
  isHover: boolean;
  accentColor: string;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

/**
 * Renders a single date cell with selection states, range highlighting, and holiday indicators
 */
export const DateCell: React.FC<DateCellProps> = ({
  date,
  dayOfWeek,
  isCurrentMonth,
  isSelected,
  isStartDate,
  isEndDate,
  isInRange,
  isHover,
  accentColor,
  onDateClick,
  onDateHover,
}) => {
  const todayDate = new Date();
  const isTodayCell = checkToday(date);

  const holiday = useMemo(() => {
    return getHolidayForDate(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
  }, [date]);

  const getBackground = (): string => {
    if (isStartDate || isEndDate) {
      return accentColor;
    }
    if (isInRange) {
      return `${accentColor}33`; // 20% opacity
    }
    if (isHover) {
      return `${accentColor}1a`; // 10% opacity
    }
    return "";
  };

  return (
    <div
      className={`
        aspect-square flex flex-col items-center justify-center rounded
        transition-all duration-200 cursor-pointer relative text-sm
        ${isCurrentMonth ? "font-semibold" : "text-gray-300"}
        ${isSelected && "font-bold scale-110"}
        border border-transparent
        ${dayOfWeek >= 5 ? "text-blue-600" : "text-gray-900"}
        hover:shadow-md hover:scale-105 hover:bg-gray-100
        active:scale-95
      `}
      style={{
        backgroundColor: getBackground(),
        color: isStartDate || isEndDate ? "white" : undefined,
        borderColor: isTodayCell ? accentColor : undefined,
      }}
      onClick={() => onDateClick(date)}
      onMouseEnter={() => onDateHover(date)}
      onMouseLeave={() => onDateHover(null)}
    >
      <span>{date.getDate()}</span>

      {/* Holiday indicator */}
      {isCurrentMonth && (
        <HolidayDot holiday={holiday} accentColor={accentColor} />
      )}
    </div>
  );
};
