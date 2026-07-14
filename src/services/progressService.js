/**
 * Progress service — handles fetching and updating user progress.
 * In development mode with mock data, uses local AsyncStorage.
 * In production, makes API calls to the backend.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

import { CONFIG } from '../config';
import { api } from './api';
import {
  INITIAL_COMPLETED_IDS,
  getQuestionsWithProgress,
  buildRoadmap,
  getDifficultyCounts,
} from '../utils/progressUtils';

const STORAGE_KEY = CONFIG.STORAGE_KEYS.COMPLETED_QUESTION_IDS;

/**
 * Load completed question IDs from storage or API.
 */
export async function fetchCompletedIds() {
  if (CONFIG.ENABLE_MOCK_DATA) {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
      // Initialize with default completed IDs
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COMPLETED_IDS));
      return INITIAL_COMPLETED_IDS;
    } catch {
      return INITIAL_COMPLETED_IDS;
    }
  }

  const data = await api.get('/progress/completed');
  return data.completedIds || [];
}

/**
 * Save completed question IDs to storage or API.
 */
export async function saveCompletedIds(completedIds) {
  if (CONFIG.ENABLE_MOCK_DATA) {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Silently fail — in-memory state is preserved
    }
    return;
  }

  await api.put('/progress/completed', { completedIds });
}

/**
 * Toggle a question's completion status.
 */
export async function toggleQuestionCompletion(completedIds, questionId) {
  const nextIds = completedIds.includes(questionId)
    ? completedIds.filter((id) => id !== questionId)
    : [...completedIds, questionId];

  await saveCompletedIds(nextIds);
  return nextIds;
}

/**
 * Get questions with their completion status.
 */
export function getQuestionsStatus(completedIds) {
  return getQuestionsWithProgress(completedIds);
}

/**
 * Get the roadmap with progress data.
 */
export function getRoadmapWithProgress(completedIds) {
  return buildRoadmap(completedIds);
}

/**
 * Get difficulty counts.
 */
export function getDifficultyBreakdown(questionsWithProgress) {
  return getDifficultyCounts(questionsWithProgress);
}