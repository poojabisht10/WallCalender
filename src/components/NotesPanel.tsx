/**
 * NotesPanel Component
 * Manages month-level and date-range-specific notes with localStorage persistence
 */

import React, { useState, useCallback, useEffect } from "react";
import { Save, Trash2, ChevronDown, ChevronUp } from "lucide-react";
import {
  getMonthNotes,
  setMonthNotes,
  getSavedNotes,
  saveDateRangeNote,
  deleteSavedNote,
} from "../utils/localStorage";
import { formatDate } from "../utils/dates";
import { SavedNote } from "../types";

interface NotesPanelProps {
  year: number;
  month: number;
  selectedStart: Date | null;
  selectedEnd: Date | null;
  accentColor: string;
  borderColor: string;
  isDarkMode?: boolean;
  onClearRange: () => void;
  isMobile: boolean;
}

/**
 * Renders a notes panel with month-level notes and date-range-specific saved notes
 * Includes persistence via localStorage and range selection/clearing
 */
export const NotesPanel: React.FC<NotesPanelProps> = ({
  year,
  month,
  selectedStart,
  selectedEnd,
  accentColor,
  borderColor,
  isDarkMode = false,
  onClearRange,
  isMobile,
}) => {
  const [generalNotes, setGeneralNotes] = useState("");
  const [rangeNoteTitle, setRangeNoteTitle] = useState("");
  const [rangeNoteContent, setRangeNoteContent] = useState("");
  const [savedNotes, setSavedNotes] = useState<SavedNote[]>([]);
  const [isExpanded, setIsExpanded] = useState(!isMobile);

  // Load notes on mount and when month changes
  useEffect(() => {
    setGeneralNotes(getMonthNotes(year, month));
    setSavedNotes(getSavedNotes(year, month));
  }, [year, month]);

  // Save general notes with debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setMonthNotes(year, month, generalNotes);
    }, 500);

    return () => clearTimeout(timer);
  }, [generalNotes, year, month]);

  const handleSaveRangeNote = useCallback(() => {
    if (!selectedStart || !selectedEnd || !rangeNoteTitle.trim()) {
      alert("Please select a date range and enter a title");
      return;
    }

    const newNote = saveDateRangeNote(
      year,
      month,
      rangeNoteTitle,
      rangeNoteContent,
      formatDate(selectedStart),
      formatDate(selectedEnd),
    );

    setSavedNotes((prev) => [...prev, newNote]);
    setRangeNoteTitle("");
    setRangeNoteContent("");
  }, [
    selectedStart,
    selectedEnd,
    rangeNoteTitle,
    rangeNoteContent,
    year,
    month,
  ]);

  const handleDeleteNote = useCallback(
    (noteId: string) => {
      deleteSavedNote(year, month, noteId);
      setSavedNotes((prev) => prev.filter((n) => n.id !== noteId));
    },
    [year, month],
  );

  const hasDateRange = selectedStart && selectedEnd;

  return (
    <div
      className={`
        flex flex-col
        ${isMobile ? "w-full order-first" : "w-72 lg:w-80 border-r order-first"}
        ${isMobile ? "border-b p-3 md:p-4 mb-0" : "p-4 md:p-5 lg:p-6"}
        ${isDarkMode ? "bg-gray-800" : "bg-white"}
        transition-all duration-300
      `}
      style={{ borderColor: borderColor }}
    >
      {/* Header with toggle for mobile */}
      {!isMobile && (
        <h3
          className={`text-lg font-bold mb-4 uppercase tracking-wide ${
            isDarkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Notes
        </h3>
      )}
      {isMobile && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-full flex items-center justify-between mb-2 ${
            isDarkMode ? "text-white" : ""
          }`}
          style={{ color: accentColor }}
        >
          <h3 className="text-sm font-semibold">Notes</h3>
          {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      )}

      {(!isMobile || isExpanded) && (
        <div className="flex-1 flex flex-col space-y-3">
          {/* General Notes Section */}
          <div className="flex-1 flex flex-col min-h-0">
            <h4
              className={`text-xs font-semibold mb-2 uppercase tracking-wider ${
                isDarkMode ? "text-white" : "text-gray-700"
              }`}
            >
              Month Notes
            </h4>

            {/* Ruled lines container */}
            <div
              className={`relative rounded border overflow-hidden flex-1 p-3 flex flex-col ${
                isDarkMode
                  ? "bg-gray-700 border-gray-600"
                  : "bg-white border-gray-200"
              }`}
            >
              <textarea
                value={generalNotes}
                onChange={(e) => setGeneralNotes(e.target.value)}
                placeholder={
                  isDarkMode
                    ? "Add notes..."
                    : "Add general notes for this month..."
                }
                className={`w-full flex-1 bg-transparent resize-none focus:outline-none text-sm relative z-10 ${
                  isDarkMode ? "text-white" : ""
                }`}
                style={{
                  backgroundImage: `repeating-linear-gradient(
                    to bottom,
                    transparent 0px,
                    transparent 24px,
                    ${borderColor}40 24px,
                    ${borderColor}40 25px
                  )`,
                  backgroundPosition: "0 12px",
                  lineHeight: "25px",
                  paddingTop: "12px",
                }}
              />
            </div>
          </div>

          {/* Date Range Notes Section */}
          {hasDateRange && (
            <div
              className={`rounded-lg border p-3 ${
                isDarkMode ? "border-gray-700" : ""
              }`}
              style={{
                backgroundColor: `${accentColor}${isDarkMode ? "15" : "08"}`,
                borderColor: isDarkMode
                  ? `${accentColor}40`
                  : `${accentColor}20`,
              }}
            >
              <div className="flex items-start justify-between mb-2">
                <h4
                  className={`text-sm font-semibold ${
                    isDarkMode ? "text-white" : "text-gray-700"
                  }`}
                >
                  Range Note
                </h4>
                <button
                  onClick={onClearRange}
                  className={`text-xs font-medium transition-colors ${
                    isDarkMode
                      ? "text-gray-400 hover:text-red-400"
                      : "text-gray-500 hover:text-red-500"
                  }`}
                >
                  Clear
                </button>
              </div>

              <p
                className={`text-sm mb-3 ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                }`}
              >
                {selectedStart!.toLocaleDateString()} to{" "}
                {selectedEnd!.toLocaleDateString()}
              </p>

              <input
                type="text"
                value={rangeNoteTitle}
                onChange={(e) => setRangeNoteTitle(e.target.value)}
                placeholder="Note title"
                className={`w-full p-2 border rounded mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "border-gray-300"
                }`}
                style={
                  {
                    "--tw-ring-color": `${accentColor}40`,
                  } as React.CSSProperties
                }
              />

              <textarea
                value={rangeNoteContent}
                onChange={(e) => setRangeNoteContent(e.target.value)}
                placeholder="Add details for this date range..."
                className={`w-full p-2 border rounded resize-none text-sm focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
                  isDarkMode
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                    : "border-gray-300"
                }`}
                rows={3}
                style={
                  {
                    "--tw-ring-color": `${accentColor}40`,
                  } as React.CSSProperties
                }
              />

              <button
                onClick={handleSaveRangeNote}
                className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-medium text-white transition-colors text-sm hover:opacity-90"
                style={{ backgroundColor: accentColor }}
              >
                <Save size={16} />
                Save Note
              </button>
            </div>
          )}

          {/* Saved Notes List */}
          {savedNotes.length > 0 && (
            <div className="space-y-3">
              <h4
                className={`text-sm font-semibold uppercase tracking-wider ${
                  isDarkMode ? "text-white" : "text-gray-700"
                }`}
              >
                Saved Notes
              </h4>
              <div className="space-y-2 max-h-56 overflow-y-auto">
                {savedNotes.map((note) => (
                  <div
                    key={note.id}
                    className={`p-3 rounded-lg border transition-colors ${
                      isDarkMode
                        ? "bg-gray-700 border-gray-600 hover:border-gray-500"
                        : "bg-gray-50 border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-1">
                      <h5
                        className={`font-medium text-sm ${
                          isDarkMode ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {note.title}
                      </h5>
                      <button
                        onClick={() => handleDeleteNote(note.id)}
                        className={`transition-colors flex-shrink-0 ml-2 ${
                          isDarkMode
                            ? "text-gray-500 hover:text-red-400"
                            : "text-gray-400 hover:text-red-500"
                        }`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <p
                      className={`text-xs mb-1 ${
                        isDarkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {note.startDate} to {note.endDate}
                    </p>
                    <p
                      className={`text-xs break-words line-clamp-2 ${
                        isDarkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {note.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
