/**
 * Environment configuration for Warrior AI.
 * Update these values for different environments (development, staging, production).
 */

const ENV = {
  development: {
    API_BASE_URL: 'http://localhost:5000/api',
    ENABLE_ANALYTICS: false,
    ENABLE_MOCK_DATA: true,
  },
  production: {
    API_BASE_URL: 'https://api.warriorai.com/api',
    ENABLE_ANALYTICS: true,
    ENABLE_MOCK_DATA: false,
  },
};

const getCurrentEnv = () => {
  try {
    // Allow runtime override via __DEV__ global (set by React Native/Expo)
    return __DEV__ ? 'development' : 'production';
  } catch {
    return 'development';
  }
};

const currentEnv = getCurrentEnv();

export const CONFIG = {
  APP_NAME: 'Warrior AI',
  ENV: currentEnv,
  ...ENV[currentEnv],
  STORAGE_KEYS: {
    COMPLETED_QUESTION_IDS: '@warrior_ai/completed_question_ids',
    AUTH_TOKEN: '@warrior_ai/auth_token',
    USER_PROFILE: '@warrior_ai/user_profile',
    BOOKMARKS: '@warrior_ai/bookmarks',
    NOTES: '@warrior_ai/notes',
  },
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 20,
  },
  AI: {
    MAX_HINTS_PER_PROBLEM: 3,
  },
};