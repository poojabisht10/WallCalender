/**
 * QuickActions Component
 * Provides quick date range selection, undo/redo, export, stats, and dark mode toggle
 */

import React from "react";
import { PRESET_RANGES } from "../utils/dateRanges";

interface QuickActionsProps {
  accentColor: string;
  onSelectPreset: (key: string) => void;
  onExport: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  showStats: boolean;
  onToggleStats: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const QuickActions: React.FC<QuickActionsProps> = ({
  accentColor,
  onSelectPreset,
  onExport,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  showStats,
  onToggleStats,
  isDarkMode,
  onToggleDarkMode,
}) => {
  return (
    <div
      className={`rounded-xl shadow-lg p-1.5 md:p-2 mb-2 border-b-2 ${
        isDarkMode ? "bg-gray-800" : "bg-white"
      }`}
      style={{ borderColor: accentColor + "40" }}
    >
      {/* Quick Filters */}
      <div className="mb-2">
        <h3
          className={`text-xs font-bold mb-1 uppercase tracking-widest ${
            isDarkMode ? "text-white" : "text-gray-700"
          }`}
        >
          ⚡ Quick Select
        </h3>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-0.5">
          {Object.entries(PRESET_RANGES).map(([key, preset]) => (
            <button
              key={key}
              onClick={() => onSelectPreset(key)}
              className={`px-1.5 py-1 rounded text-xs font-semibold transition-all duration-200 active:scale-95 border-l-2 ${
                isDarkMode
                  ? "bg-gray-700 hover:bg-gray-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-900"
              }`}
              style={{
                borderColor: accentColor,
              }}
              title={preset.label}
            >
              {preset.label.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className={`px-2 py-1 rounded text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 ${
            isDarkMode
              ? "bg-blue-900 text-blue-200 hover:bg-blue-800"
              : "bg-blue-50 text-blue-600 hover:bg-blue-100"
          }`}
        >
          ↶ Undo
        </button>

        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className={`px-2 py-1 rounded text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 ${
            isDarkMode
              ? "bg-green-900 text-green-200 hover:bg-green-800"
              : "bg-green-50 text-green-600 hover:bg-green-100"
          }`}
        >
          ↷ Redo
        </button>

        <button
          onClick={onExport}
          title="Export selection to JSON"
          className={`px-2 py-1 rounded text-xs font-bold transition-all active:scale-95 ${
            isDarkMode
              ? "bg-purple-900 text-purple-200 hover:bg-purple-800"
              : "bg-purple-50 text-purple-600 hover:bg-purple-100"
          }`}
        >
          📥 Export
        </button>

        <button
          onClick={onToggleStats}
          className="px-2 py-1 rounded transition-all text-xs font-bold active:scale-95"
          style={{
            backgroundColor: showStats
              ? isDarkMode
                ? `${accentColor}40`
                : `${accentColor}20`
              : isDarkMode
                ? "#374151"
                : "#f3f4f6",
            color: showStats ? accentColor : isDarkMode ? "#d1d5db" : "#374151",
            border: showStats
              ? `2px solid ${accentColor}`
              : "2px solid transparent",
          }}
        >
          📊 Stats
        </button>

        <button
          onClick={onToggleDarkMode}
          className={`px-2 py-1 rounded text-xs font-bold transition-all active:scale-95 ${
            isDarkMode
              ? "bg-gray-700 hover:bg-gray-600 text-yellow-300"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          {isDarkMode ? "☀️" : "🌙"}
        </button>
      </div>
    </div>
  );
};
