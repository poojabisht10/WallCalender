/**
 * TypeScript type definitions for the WallCalendar component
 */

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface SavedNote {
  id: string;
  startDate: string;
  endDate: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface MonthNotes {
  monthKey: string;
  generalNotes: string;
  savedNotes: SavedNote[];
}

export interface CalendarState {
  year: number;
  month: number;
  selectedRange: DateRange;
  hoverRange: DateRange;
}
