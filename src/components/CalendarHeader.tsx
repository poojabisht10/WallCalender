/**
 * CalendarHeader Component
 * Displays month/year title and navigation controls
 */

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getMonthName } from "../utils/dates";

interface CalendarHeaderProps {
  year: number;
  month: number;
  accentColor: string;
  isDarkMode?: boolean;
  onPrevMonth: () => void;
  onNextMonth: () => void;
}

/**
 * Renders the calendar header with month/year and navigation buttons
 * Includes smooth transition effects on month change
 */
export const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  year,
  month,
  accentColor,
  isDarkMode = false,
  onPrevMonth,
  onNextMonth,
}) => {
  const [isFlipping, setIsFlipping] = useState(false);

  const handleNavigation = (direction: "prev" | "next") => {
    setIsFlipping(true);
    setTimeout(() => {
      direction === "prev" ? onPrevMonth() : onNextMonth();
      setIsFlipping(false);
    }, 200);
  };

  return (
    <div
      className={`flex items-center justify-between mb-1 pb-0.5 border-b ${
        isDarkMode ? "border-gray-700" : "border-gray-200"
      }`}
    >
      <button
        onClick={() => handleNavigation("prev")}
        className={`p-1 rounded-lg transition-all duration-200 active:scale-95 ${
          isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
        }`}
        aria-label="Previous month"
      >
        <ChevronLeft
          className="w-4 h-4 md:w-5 md:h-5"
          style={{ color: accentColor }}
        />
      </button>

      <div
        className={`flex-1 text-center ${isFlipping ? "animate-flip-vertical" : ""}`}
        style={{ perspective: "1000px" }}
      >
        <h2
          className={`text-base md:text-lg font-bold ${
            isDarkMode ? "text-white" : "text-gray-900"
          }`}
        >
          {getMonthName(month)} {year}
        </h2>
      </div>

      <button
        onClick={() => handleNavigation("next")}
        className={`p-1 rounded-lg transition-all duration-200 active:scale-95 ${
          isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
        }`}
        aria-label="Next month"
      >
        <ChevronRight
          className="w-6 h-6 md:w-7 md:h-7"
          style={{ color: accentColor }}
        />
      </button>
    </div>
  );
};
