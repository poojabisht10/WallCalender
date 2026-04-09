/**
 * StatsPanel Component
 * Displays statistics about selected date ranges
 */

import React from "react";

interface StatsPanelProps {
  stats: { days: number; weeks: number; months: number } | null;
  accentColor: string;
  isVisible: boolean;
  isDarkMode?: boolean;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  stats,
  accentColor,
  isVisible,
  isDarkMode = false,
}) => {
  if (!isVisible || !stats) return null;

  return (
    <div
      className={`animate-fade-in rounded-xl p-1.5 md:p-2 mb-2 border-l-4 shadow-md ${
        isDarkMode
          ? "bg-gradient-to-br from-gray-800 to-gray-700"
          : "bg-gradient-to-br from-blue-50 to-indigo-50"
      }`}
      style={{ borderColor: accentColor }}
    >
      <h3
        className={`text-xs font-bold uppercase tracking-widest mb-1 ${
          isDarkMode ? "text-white" : "text-gray-700"
        }`}
      >
        📈 Statistics
      </h3>

      <div className="grid grid-cols-3 gap-1">
        <div
          className={`rounded p-2 text-center shadow-sm border-t-2 ${
            isDarkMode ? "bg-gray-700 text-white" : "bg-white"
          }`}
          style={{ borderColor: accentColor }}
        >
          <div className="text-lg font-bold" style={{ color: accentColor }}>
            {stats.days}
          </div>
          <div
            className={`text-xs font-semibold mt-0.5 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Days
          </div>
        </div>

        <div
          className={`rounded p-2 text-center shadow-sm border-t-2 ${
            isDarkMode ? "bg-gray-700 text-white" : "bg-white"
          }`}
          style={{ borderColor: accentColor }}
        >
          <div className="text-lg font-bold" style={{ color: accentColor }}>
            {stats.weeks}
          </div>
          <div
            className={`text-xs font-semibold mt-0.5 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Weeks
          </div>
        </div>

        <div
          className={`rounded p-2 text-center shadow-sm border-t-2 ${
            isDarkMode ? "bg-gray-700 text-white" : "bg-white"
          }`}
          style={{ borderColor: accentColor }}
        >
          <div className="text-lg font-bold" style={{ color: accentColor }}>
            {stats.months}
          </div>
          <div
            className={`text-xs font-semibold mt-0.5 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            Months
          </div>
        </div>
      </div>
    </div>
  );
};
