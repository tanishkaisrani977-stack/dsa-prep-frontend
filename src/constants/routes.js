export const ROUTES = {
  // Core app screens
  DASHBOARD: 'Dashboard',
  ROADMAP: 'Roadmap',
  QUESTIONS: 'Questions',
  AI_MENTOR: 'AIMentor',

  // Missing pages — added for future implementation
  LANDING: 'Landing',
  PROFILE: 'Profile',
  PRICING: 'Pricing',
  BOOKMARKS: 'Bookmarks',
  NOTES: 'Notes',
  LEADERBOARD: 'Leaderboard',
  ACHIEVEMENTS: 'Achievements',
  MOCK_INTERVIEW: 'MockInterview',
  CONTESTS: 'Contests',
  LOGIN: 'Login',
  REGISTER: 'Register',
};

export const NAV_ITEMS = [
  { label: 'Roadmap', route: ROUTES.ROADMAP },
  { label: 'Questions', route: ROUTES.QUESTIONS },
  { label: 'AI Mentor', route: ROUTES.AI_MENTOR },
  { label: 'Dashboard', route: ROUTES.DASHBOARD },
];

/**
 * Routes that require authentication to access.
 */
export const PROTECTED_ROUTES = [
  ROUTES.DASHBOARD,
  ROUTES.PROFILE,
  ROUTES.BOOKMARKS,
  ROUTES.NOTES,
];

/**
 * Public routes that don't require authentication.
 */
export const PUBLIC_ROUTES = [
  ROUTES.LANDING,
  ROUTES.LOGIN,
  ROUTES.REGISTER,
  ROUTES.PRICING,
];