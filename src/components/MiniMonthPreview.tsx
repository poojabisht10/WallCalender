/**
 * MiniMonthPreview Component
 * Displays tiny previews of adjacent months for navigation
 */

import React from "react";
import {
  generateCalendarGrid,
  getMonthName,
  getPreviousMonth,
  getNextMonth,
} from "../utils/dates";

interface MiniMonthPreviewProps {
  year: number;
  month: number;
  accentColor: string;
  isDarkMode?: boolean;
}

/**
 * Shows miniature calendars of the previous and next months
 * Provides visual context for calendar navigation
 */
export const MiniMonthPreview: React.FC<MiniMonthPreviewProps> = ({
  year,
  month,
  accentColor,
  isDarkMode = false,
}) => {
  const [prevYear, prevMonth] = getPreviousMonth(year, month);
  const [nextYear, nextMonth] = getNextMonth(year, month);

  const prevGrid = generateCalendarGrid(prevYear, prevMonth);
  const nextGrid = generateCalendarGrid(nextYear, nextMonth);

  const MiniGrid = ({
    gridData,
    gridMonth,
    gridYear,
  }: {
    gridData: (number | null)[];
    gridMonth: number;
    gridYear: number;
  }) => (
    <div className="text-center">
      <h4
        className={`text-xs font-semibold mb-1 ${
          isDarkMode ? "text-gray-300" : "text-gray-700"
        }`}
      >
        {getMonthName(gridMonth).slice(0, 3)}
      </h4>
      <div className="grid grid-cols-7 gap-0.5 text-xs">
        {gridData.slice(0, 14).map((day, idx) => (
          <div
            key={idx}
            className={`
              w-5 h-5 flex items-center justify-center rounded text-center
              ${day && day > 0 ? `font-semibold ${isDarkMode ? "text-white" : "text-gray-700"}` : isDarkMode ? "text-gray-600" : "text-gray-300"}
            `}
          >
            {day && day > 0 ? day : ""}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div
      className={`hidden lg:flex gap-1 text-xs mt-2 px-1 ${
        isDarkMode ? "text-gray-400" : "text-gray-600"
      }`}
    >
      <MiniGrid gridData={prevGrid} gridMonth={prevMonth} gridYear={prevYear} />
      <div className={isDarkMode ? "text-gray-600" : "text-gray-300"}>→</div>
      <MiniGrid gridData={nextGrid} gridMonth={nextMonth} gridYear={nextYear} />
    </div>
  );
};
