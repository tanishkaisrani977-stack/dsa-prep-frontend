/**
 * Question service — handles fetching, searching, and filtering problems.
 * In development mode with mock data, returns local data.
 * In production, makes API calls to the backend.
 */

import { questions, revisionSheets, platformStats } from '../data/dsaData';
import { CONFIG } from '../config';
import { api } from './api';

const ENDPOINTS = {
  ALL_QUESTIONS: '/questions',
  QUESTION_BY_ID: (id) => `/questions/${id}`,
  SEARCH: '/questions/search',
  PLATFORM_STATS: '/questions/platform-stats',
};

/**
 * Get all questions with optional search and filters.
 */
export async function fetchQuestions({ search, difficulty, topic, company } = {}) {
  if (CONFIG.ENABLE_MOCK_DATA) {
    let result = [...questions];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.topic.toLowerCase().includes(q) ||
          item.platform.toLowerCase().includes(q) ||
          item.company.toLowerCase().includes(q)
      );
    }

    if (difficulty) {
      result = result.filter((item) => item.difficulty === difficulty);
    }

    if (topic) {
      result = result.filter((item) => item.topic.toLowerCase().includes(topic.toLowerCase()));
    }

    if (company) {
      result = result.filter((item) => item.company.toLowerCase().includes(company.toLowerCase()));
    }

    return result;
  }

  return api.get(ENDPOINTS.ALL_QUESTIONS, { params: { search, difficulty, topic, company } });
}

/**
 * Get a single question by its ID.
 */
export async function fetchQuestionById(id) {
  if (CONFIG.ENABLE_MOCK_DATA) {
    return questions.find((q) => q.id === id) || null;
  }

  return api.get(ENDPOINTS.QUESTION_BY_ID(id));
}

/**
 * Get revision sheets / topics.
 */
export async function fetchRevisionSheets() {
  if (CONFIG.ENABLE_MOCK_DATA) {
    return revisionSheets;
  }

  return api.get('/revision-sheets');
}

/**
 * Get platform statistics.
 */
export async function fetchPlatformStats() {
  if (CONFIG.ENABLE_MOCK_DATA) {
    return platformStats;
  }

  return api.get(ENDPOINTS.PLATFORM_STATS);
}