// This is a simple in-memory store for the user's profile data.
// In a real application, this would be replaced with a database or a state management library.

export let userProfile = {
  firstName: 'Max',
  lastName: 'Robinson',
  email: 'm@example.com',
  careerGoal: 'To become a Data Scientist specializing in Natural Language Processing.',
  skills: ['Python', 'Data Analysis', 'Machine Learning', 'SQL', 'Problem Solving'],
  careerGoals: 'To become a Data Scientist specializing in Natural Language Processing.',
};

export function updateUserProfile(newProfile: typeof userProfile) {
  userProfile = { ...userProfile, ...newProfile };
}
