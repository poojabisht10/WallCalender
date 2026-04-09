/**
 * HolidayDot Component
 * Displays a colored dot and tooltip for holidays
 */

import React, { useState } from "react";
import { Holiday } from "../utils/holidays";

interface HolidayDotProps {
  holiday: Holiday | undefined;
  accentColor: string;
}

/**
 * Renders a small dot indicator for holidays with hover tooltip
 */
export const HolidayDot: React.FC<HolidayDotProps> = ({
  holiday,
  accentColor,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  if (!holiday) return null;

  return (
    <div className="relative inline-block">
      <div
        className="w-2 h-2 rounded-full mx-auto mt-1"
        style={{ backgroundColor: accentColor }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      />
      {showTooltip && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap z-50 pointer-events-none">
          {holiday.name}
        </div>
      )}
    </div>
  );
};
