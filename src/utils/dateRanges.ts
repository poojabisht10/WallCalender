/**
 * Preset date range utilities for quick selection
 */

export interface PresetRange {
  label: string;
  getValue: (today: Date) => { start: Date; end: Date };
}

export const PRESET_RANGES: Record<string, PresetRange> = {
  today: {
    label: "Today",
    getValue: (today: Date) => ({
      start: today,
      end: today,
    }),
  },
  thisWeek: {
    label: "This Week",
    getValue: (today: Date) => {
      const start = new Date(today);
      start.setDate(today.getDate() - today.getDay());
      const end = new Date(start);
      end.setDate(start.getDate() + 6);
      return { start, end };
    },
  },
  thisMonth: {
    label: "This Month",
    getValue: (today: Date) => ({
      start: new Date(today.getFullYear(), today.getMonth(), 1),
      end: new Date(today.getFullYear(), today.getMonth() + 1, 0),
    }),
  },
  lastWeek: {
    label: "Last Week",
    getValue: (today: Date) => {
      const end = new Date(today);
      end.setDate(today.getDate() - today.getDay() - 1);
      const start = new Date(end);
      start.setDate(end.getDate() - 6);
      return { start, end };
    },
  },
  lastMonth: {
    label: "Last Month",
    getValue: (today: Date) => ({
      start: new Date(today.getFullYear(), today.getMonth() - 1, 1),
      end: new Date(today.getFullYear(), today.getMonth(), 0),
    }),
  },
  last30Days: {
    label: "Last 30 Days",
    getValue: (today: Date) => {
      const end = new Date(today);
      const start = new Date(today);
      start.setDate(today.getDate() - 30);
      return { start, end };
    },
  },
};
