/**
 * WallCalendar Component
 * Main interactive wall calendar component with all features:
 * - Dynamic hero image and theme per month
 * - Date range selection with hover preview
 * - Month-level and date-range-specific notes with localStorage persistence
 * - Fully responsive design (desktop side-by-side, mobile stacked)
 * - Public holiday indicators
 * - Mini month previews
 * - Smooth animations
 */

import React, { useState, useCallback, useEffect, useMemo } from "react";
import { X } from "lucide-react";
import { getThemeForMonth } from "../utils/themes";
import { getNextMonth, getPreviousMonth, formatDate } from "../utils/dates";
import { CalendarHeader } from "./CalendarHeader";
import { DateGrid } from "./DateGrid";
import { NotesPanel } from "./NotesPanel";
import { MiniMonthPreview } from "./MiniMonthPreview";
import { StatsPanel } from "./StatsPanel";
import { DateRange } from "../types";

/**
 * Main WallCalendar component
 * Orchestrates all sub-components and manages calendar state, selection, and theming
 */
export const WallCalendar: React.FC = () => {
  // Calendar navigation state
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth());

  // Date selection state
  const [selectedRange, setSelectedRange] = useState<DateRange>({
    start: null,
    end: null,
  });

  // Hover preview state
  const [hoverDate, setHoverDate] = useState<Date | null>(null);

  // Responsive state
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Creative features state
  const [showStats, setShowStats] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const [selectionHistory, setSelectionHistory] = useState<DateRange[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [imageLoaded, setImageLoaded] = useState(true);
  const [imageError, setImageError] = useState(false);

  const theme = useMemo(() => getThemeForMonth(month), [month]);

  // Reset image states when month changes
  useEffect(() => {
    setImageLoaded(true);
    setImageError(false);
  }, [month]);

  // Calculate statistics
  const stats = useMemo(() => {
    if (!selectedRange.start || !selectedRange.end) {
      return null;
    }

    const days = Math.ceil(
      (selectedRange.end.getTime() - selectedRange.start.getTime()) /
        (1000 * 60 * 60 * 24),
    );
    const weeks = Math.ceil(days / 7);
    const months = Math.ceil(days / 30);

    return { days: Math.max(1, days), weeks, months };
  }, [selectedRange]);

  // Handle window resize for responsive behavior
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrevMonth();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNextMonth();
        } else if (e.key === "z") {
          e.preventDefault();
          handleUndo();
        } else if (e.key === "y") {
          e.preventDefault();
          handleRedo();
        } else if (e.key === "t") {
          e.preventDefault();
          handleGoToToday();
        }
      } else if (e.key === "Escape" && selectedRange.start) {
        handleClearRange();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedRange.start]);

  /**
   * Handle date cell clicks for range selection
   * First click = start date, second click = end date, third click = reset and start new
   */
  const handleDateClick = useCallback(
    (date: Date) => {
      let newRange: DateRange;

      if (!selectedRange.start && !selectedRange.end) {
        newRange = { start: date, end: null };
      } else if (selectedRange.start && !selectedRange.end) {
        newRange = { start: selectedRange.start, end: date };
      } else {
        newRange = { start: date, end: null };
      }

      // Add to history
      setSelectionHistory((prev) => [
        ...prev.slice(0, historyIndex + 1),
        newRange,
      ]);
      setHistoryIndex((prev) => prev + 1);
      setSelectedRange(newRange);

      // Clear hover when selecting
      setHoverDate(null);
    },
    [selectedRange, historyIndex],
  );

  /**
   * Handle hover for range preview
   */
  const handleDateHover = useCallback(
    (date: Date | null) => {
      if (selectedRange.start && !selectedRange.end) {
        setHoverDate(date);
      }
    },
    [selectedRange.start, selectedRange.end],
  );

  /**
   * Clear the current selection
   */
  const handleClearRange = useCallback(() => {
    setSelectedRange({ start: null, end: null });
    setHoverDate(null);
  }, []);

  /**
   * Undo the last selection
   */
  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setSelectedRange(selectionHistory[newIndex]);
    }
  }, [historyIndex, selectionHistory]);

  /**
   * Redo the last undone selection
   */
  const handleRedo = useCallback(() => {
    if (historyIndex < selectionHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setSelectedRange(selectionHistory[newIndex]);
    }
  }, [historyIndex, selectionHistory]);

  /**
   * Navigate to previous month
   */
  const handlePrevMonth = useCallback(() => {
    const [newYear, newMonth] = getPreviousMonth(year, month);
    setYear(newYear);
    setMonth(newMonth);
  }, [year, month]);

  /**
   * Navigate to next month
   */
  const handleNextMonth = useCallback(() => {
    const [newYear, newMonth] = getNextMonth(year, month);
    setYear(newYear);
    setMonth(newMonth);
  }, [year, month]);

  /**
   * Navigate to today
   */
  const handleGoToToday = useCallback(() => {
    const today = new Date();
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  }, []);

  // Handle image loading
  const handleImageLoad = useCallback(() => {
    setImageLoaded(true);
    setImageError(false);
  }, []);

  const handleImageError = useCallback(() => {
    setImageLoaded(true);
    setImageError(true);
  }, []);

  return (
    <div
      className={`min-h-screen transition-colors duration-500 py-2 md:py-3 px-2 md:px-3 ${isDarkMode ? "bg-gray-900" : ""}`}
      style={{
        backgroundColor: isDarkMode ? "#111827" : theme.backgroundColor,
      }}
    >
      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div
            className={`rounded-xl p-6 max-w-md w-full shadow-2xl ${
              isDarkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2
                className={`text-lg font-bold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                ⌨️ Keyboard Shortcuts
              </h2>
              <button
                onClick={() => setShowHelp(false)}
                className={`text-2xl leading-none ${
                  isDarkMode
                    ? "text-gray-400 hover:text-gray-200"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                ×
              </button>
            </div>
            <div
              className={`space-y-3 text-sm ${
                isDarkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              <div
                className="flex justify-between items-center pb-2 border-b"
                style={{ borderColor: theme.accentColor + "30" }}
              >
                <span>Previous Month</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  Cmd ← / Ctrl ←
                </span>
              </div>
              <div
                className="flex justify-between items-center pb-2 border-b"
                style={{ borderColor: theme.accentColor + "30" }}
              >
                <span>Next Month</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  Cmd → / Ctrl →
                </span>
              </div>
              <div
                className="flex justify-between items-center pb-2 border-b"
                style={{ borderColor: theme.accentColor + "30" }}
              >
                <span>Go to Today</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  Cmd T / Ctrl T
                </span>
              </div>
              <div
                className="flex justify-between items-center pb-2 border-b"
                style={{ borderColor: theme.accentColor + "30" }}
              >
                <span>Undo</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  Cmd Z / Ctrl Z
                </span>
              </div>
              <div
                className="flex justify-between items-center pb-2 border-b"
                style={{ borderColor: theme.accentColor + "30" }}
              >
                <span>Redo</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  Cmd Y / Ctrl Y
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span>Clear Selection</span>
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: theme.accentColor }}
                >
                  Esc
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className={`max-w-6xl mx-auto`}>
        {/* Help Button - Top Right */}
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setShowHelp(true)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all hover:shadow-lg animate-bounce-slow ${
              isDarkMode
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
            title="Show keyboard shortcuts"
          >
            ? Help
          </button>
        </div>

        {/* Statistics Panel */}
        {showStats && (
          <StatsPanel
            stats={stats}
            accentColor={theme.accentColor}
            isVisible={showStats}
            isDarkMode={isDarkMode}
          />
        )}

        {/* Wall Calendar Card - Physical calendar aesthetic */}
        <div
          className={`
            rounded-xl shadow-2xl overflow-hidden
            ${isMobile ? "flex flex-col" : "flex flex-row"}
            ${isDarkMode ? "bg-gray-800" : "bg-white"}
            transition-all duration-300
          `}
        >
          {/* Left Panel: Notes - Responsive width */}
          <NotesPanel
            year={year}
            month={month}
            selectedStart={selectedRange.start}
            selectedEnd={selectedRange.end}
            accentColor={theme.accentColor}
            borderColor={theme.borderColor}
            isDarkMode={isDarkMode}
            onClearRange={handleClearRange}
            isMobile={isMobile}
          />

          {/* Right Panel: Image + Calendar - Responsive */}
          <div className={`${!isMobile ? "flex-1" : "w-full"}`}>
            {/* Hero Image with Overlay */}
            <div
              className={`relative overflow-hidden ${isMobile ? "h-40 md:h-48" : "h-56"}`}
              style={{
                background: imageError
                  ? `linear-gradient(135deg, ${theme.accentColor}, ${theme.borderColor})`
                  : undefined,
              }}
            >
              {!imageError && (
                <img
                  src={theme.imageUrl}
                  alt={theme.imageAlt}
                  className="w-full h-full object-cover"
                  onLoad={handleImageLoad}
                  onError={handleImageError}
                />
              )}

              {imageError && (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center text-white">
                    <p className="text-sm font-semibold opacity-80">📷</p>
                    <p className="text-xs opacity-70 mt-1">Image unavailable</p>
                  </div>
                </div>
              )}

              {/* Month/Year Overlay Badge - Chevron style bottom right */}
              <div
                className="absolute bottom-0 right-0 text-white shadow-lg overflow-hidden flex"
                style={{
                  backgroundColor: theme.accentColor,
                  clipPath: "polygon(20% 0%, 100% 0%, 80% 100%, 0% 100%)",
                }}
              >
                <div className="px-6 py-3 text-center">
                  <div className="text-lg font-bold leading-tight">
                    {new Date(year, month).getFullYear()}
                  </div>
                  <div className="text-sm font-bold tracking-wider leading-tight mt-0.5">
                    {new Date(year, month)
                      .toLocaleDateString("en-US", {
                        month: "long",
                      })
                      .toUpperCase()}
                  </div>
                </div>
              </div>
            </div>

            {/* Calendar Grid - Physical calendar grid style */}
            <div
              className={`p-3 md:p-4 lg:p-5 ${isDarkMode ? "bg-gray-800" : "bg-gradient-to-b from-white to-gray-50"}`}
            >
              {/* Month Navigation Header - Visible on all devices */}
              <div className="flex items-center justify-between mb-3 md:mb-4">
                <button
                  onClick={handlePrevMonth}
                  className={`p-1.5 md:p-2 rounded-lg transition-all hover:scale-110 ${
                    isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
                  }`}
                  aria-label="Previous month"
                >
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6"
                    style={{ color: theme.accentColor }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>

                <div className="text-center flex-1">
                  <h2
                    className={`text-lg md:text-xl font-bold ${
                      isDarkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {new Date(year, month).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </h2>
                </div>

                <button
                  onClick={handleNextMonth}
                  className={`p-1.5 md:p-2 rounded-lg transition-all hover:scale-110 ${
                    isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
                  }`}
                  aria-label="Next month"
                >
                  <svg
                    className="w-5 h-5 md:w-6 md:h-6"
                    style={{ color: theme.accentColor }}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </button>
              </div>

              {/* Today Button - Standout feature */}
              <button
                onClick={handleGoToToday}
                className="w-full mb-3 md:mb-4 px-4 py-2 rounded-lg font-semibold text-white text-sm transition-all hover:shadow-lg transform hover:scale-105"
                style={{ backgroundColor: theme.accentColor }}
              >
                📅 Today
              </button>

              {/* Selection Summary - Standout feature */}
              {selectedRange.start && selectedRange.end && (
                <div
                  className={`mb-4 p-3 rounded-lg border-l-4 ${
                    isDarkMode ? "bg-gray-700 text-white" : "bg-blue-50"
                  }`}
                  style={{ borderColor: theme.accentColor }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide opacity-75 mb-1">
                    Selected Range
                  </div>
                  <div className="text-sm font-bold">
                    {selectedRange.start.toLocaleDateString()} →{" "}
                    {selectedRange.end.toLocaleDateString()}
                  </div>
                  <div className="text-xs mt-1 opacity-75">
                    📅{" "}
                    {Math.ceil(
                      (selectedRange.end.getTime() -
                        selectedRange.start.getTime()) /
                        (1000 * 60 * 60 * 24),
                    )}{" "}
                    days
                  </div>
                </div>
              )}

              {/* Mini Month Preview */}
              <MiniMonthPreview
                year={year}
                month={month}
                accentColor={theme.accentColor}
                isDarkMode={isDarkMode}
              />

              {/* Main Calendar Grid - CORE FEATURE */}
              <div className="mt-4 mb-4">
                <DateGrid
                  year={year}
                  month={month}
                  selectedStart={selectedRange.start}
                  selectedEnd={selectedRange.end}
                  hoverDate={hoverDate}
                  accentColor={theme.accentColor}
                  onDateClick={handleDateClick}
                  onDateHover={handleDateHover}
                />
              </div>

              {/* Selection Controls - Hidden */}
              <div
                className={`mt-6 pt-6 border-t flex flex-wrap gap-3 items-center justify-between hidden ${
                  isDarkMode ? "border-gray-700" : "border-gray-200"
                }`}
              >
                <div>
                  {selectedRange.start && selectedRange.end && (
                    <div
                      className={`text-sm ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                    >
                      Selected:{" "}
                      <span
                        style={{ color: theme.accentColor }}
                        className="font-semibold"
                      >
                        {selectedRange.start.toLocaleDateString()} -{" "}
                        {selectedRange.end.toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleGoToToday}
                    className="px-3 py-1 text-xs font-medium text-white rounded-lg transition-opacity hover:opacity-90"
                    style={{ backgroundColor: theme.borderColor }}
                  >
                    Today
                  </button>

                  {selectedRange.start && (
                    <button
                      onClick={handleClearRange}
                      className={`px-3 py-1 text-xs font-medium rounded-lg hover:transition-colors flex items-center gap-1 ${
                        isDarkMode
                          ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <X size={14} />
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Stats Summary - Standout feature */}
              {stats && selectedRange.start && selectedRange.end && (
                <div className="mt-4 mb-4 grid grid-cols-3 gap-2">
                  <div
                    className={`p-2 rounded-lg text-center border ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600"
                        : "bg-blue-50 border-blue-200"
                    }`}
                  >
                    <div
                      className="text-lg font-bold"
                      style={{ color: theme.accentColor }}
                    >
                      {stats.days}
                    </div>
                    <div className="text-xs opacity-75">Days</div>
                  </div>
                  <div
                    className={`p-2 rounded-lg text-center border ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600"
                        : "bg-green-50 border-green-200"
                    }`}
                  >
                    <div className="text-lg font-bold text-green-600">
                      {stats.weeks}
                    </div>
                    <div className="text-xs opacity-75">Weeks</div>
                  </div>
                  <div
                    className={`p-2 rounded-lg text-center border ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600"
                        : "bg-purple-50 border-purple-200"
                    }`}
                  >
                    <div className="text-lg font-bold text-purple-600">
                      {stats.months}
                    </div>
                    <div className="text-xs opacity-75">Months</div>
                  </div>
                </div>
              )}

              {/* Quick Actions Bar - Standout feature */}
              <div className="mt-4 flex gap-2 flex-wrap">
                {selectedRange.start && (
                  <button
                    onClick={handleClearRange}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all hover:shadow-lg ${
                      isDarkMode
                        ? "bg-gray-700 text-gray-200 hover:bg-gray-600"
                        : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                    }`}
                  >
                    ✕ Clear
                  </button>
                )}
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg transition-all hover:shadow-lg"
                  style={{
                    backgroundColor: isDarkMode ? "#333" : theme.accentColor,
                    color: "white",
                  }}
                >
                  {isDarkMode ? "☀️ Light" : "🌙 Dark"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
