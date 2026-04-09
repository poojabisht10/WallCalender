/**
 * LocalStorage utilities for persisting calendar data
 */

import { MonthNotes, SavedNote } from "../types";

const NOTES_PREFIX = "calendar_notes_";
const RANGE_NOTES_PREFIX = "calendar_range_notes_";

export const getMonthNotesKey = (year: number, month: number): string => {
  return `${NOTES_PREFIX}${year}_${month}`;
};

export const getMonthNotes = (year: number, month: number): string => {
  const key = getMonthNotesKey(year, month);
  return localStorage.getItem(key) || "";
};

export const setMonthNotes = (
  year: number,
  month: number,
  notes: string,
): void => {
  const key = getMonthNotesKey(year, month);
  localStorage.setItem(key, notes);
};

export const getSavedNotes = (year: number, month: number): SavedNote[] => {
  const key = `${RANGE_NOTES_PREFIX}${year}_${month}`;
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveDateRangeNote = (
  year: number,
  month: number,
  title: string,
  content: string,
  startDate: string,
  endDate: string,
): SavedNote => {
  const notes = getSavedNotes(year, month);
  const newNote: SavedNote = {
    id: Date.now().toString(),
    title,
    content,
    startDate,
    endDate,
    createdAt: new Date().toISOString(),
  };
  notes.push(newNote);
  const key = `${RANGE_NOTES_PREFIX}${year}_${month}`;
  localStorage.setItem(key, JSON.stringify(notes));
  return newNote;
};

export const deleteSavedNote = (
  year: number,
  month: number,
  noteId: string,
): void => {
  const notes = getSavedNotes(year, month);
  const filtered = notes.filter((n) => n.id !== noteId);
  const key = `${RANGE_NOTES_PREFIX}${year}_${month}`;
  localStorage.setItem(key, JSON.stringify(filtered));
};

export const clearAllNotes = (): void => {
  const keys = Object.keys(localStorage);
  keys.forEach((key) => {
    if (key.startsWith(NOTES_PREFIX) || key.startsWith(RANGE_NOTES_PREFIX)) {
      localStorage.removeItem(key);
    }
  });
};
