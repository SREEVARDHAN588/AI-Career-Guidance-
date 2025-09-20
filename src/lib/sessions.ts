// This is a simple in-memory store for booked sessions, with localStorage persistence.
// In a real application, this would be replaced with a database.

import type { Mentor } from '@/lib/types';
import { mentors as allMentors } from '@/lib/mock-data';

const BOOKED_SESSIONS_STORAGE_KEY = 'bookedSessions';

// Function to get the booked mentor IDs from localStorage.
export function getBookedSessionIds(): string[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const storedSessions = window.localStorage.getItem(
      BOOKED_SESSIONS_STORAGE_KEY
    );
    return storedSessions ? JSON.parse(storedSessions) : [];
  } catch (error) {
    console.error('Failed to parse booked sessions from localStorage', error);
    return [];
  }
}

// Function to get the full mentor objects for booked sessions.
export function getBookedSessions(): Mentor[] {
  const sessionIds = getBookedSessionIds();
  return allMentors.filter((mentor) => sessionIds.includes(mentor.id));
}

// Function to add a session to localStorage.
export function addSession(mentorId: string) {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const currentIds = getBookedSessionIds();
    if (!currentIds.includes(mentorId)) {
      const newIds = [...currentIds, mentorId];
      window.localStorage.setItem(
        BOOKED_SESSIONS_STORAGE_KEY,
        JSON.stringify(newIds)
      );
    }
  } catch (error) {
    console.error('Failed to save session to localStorage', error);
  }
}

// Function to remove a session from localStorage.
export function removeSession(mentorId: string) {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const currentIds = getBookedSessionIds();
    const newIds = currentIds.filter((id) => id !== mentorId);
    window.localStorage.setItem(
      BOOKED_SESSIONS_STORAGE_KEY,
      JSON.stringify(newIds)
    );
  } catch (error) {
    console.error('Failed to remove session from localStorage', error);
  }
}
