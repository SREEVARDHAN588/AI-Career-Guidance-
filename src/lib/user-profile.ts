// This is a simple in-memory store for the user's profile data, with localStorage persistence.
// In a real application, this would be replaced with a database.

const PROFILE_STORAGE_KEY = 'userProfile';

// Default profile data for first-time use
const defaultProfile = {
  firstName: 'Alex',
  lastName: 'Doe',
  email: 'alex.doe@example.com',
  careerGoal: 'To become a full-stack web developer.',
  skills: ['JavaScript', 'React', 'Node.js'],
  careerGoals: 'To become a full-stack web developer.',
};

// Function to get the profile from localStorage or return the default
export function getUserProfile() {
  if (typeof window === 'undefined') {
    return defaultProfile;
  }
  try {
    const storedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    return storedProfile ? JSON.parse(storedProfile) : defaultProfile;
  } catch (error) {
    console.error("Failed to parse user profile from localStorage", error);
    return defaultProfile;
  }
}

// Function to update the profile in both memory and localStorage
export function updateUserProfile(newProfile: typeof defaultProfile) {
   if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(newProfile));
  } catch (error) {
     console.error("Failed to save user profile to localStorage", error);
  }
}

// Export a getter that can be used throughout the app.
// Note: Direct export of `userProfile` is removed to ensure data is always fresh from localStorage.
Object.defineProperty(exports, "userProfile", {
    get: getUserProfile
});
