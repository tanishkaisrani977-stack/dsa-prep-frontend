import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { CONFIG } from '../config';
import {
  INITIAL_COMPLETED_IDS,
  buildRoadmap,
  getDifficultyCounts,
  getQuestionsWithProgress,
} from '../utils/progressUtils';

const STORAGE_KEY = CONFIG.STORAGE_KEYS.COMPLETED_QUESTION_IDS;

export function useProgress() {
  const [completedIds, setCompletedIds] = useState([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadProgress() {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!isMounted) return;

        if (stored) {
          setCompletedIds(JSON.parse(stored));
        } else {
          setCompletedIds(INITIAL_COMPLETED_IDS);
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_COMPLETED_IDS));
        }
      } catch {
        if (isMounted) {
          setCompletedIds(INITIAL_COMPLETED_IDS);
        }
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    }

    loadProgress();

    return () => {
      isMounted = false;
    };
  }, []);

  const persistCompletedIds = useCallback(async (nextIds) => {
    setCompletedIds(nextIds);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
    } catch {
      // Keep in-memory state even if persistence fails.
    }
  }, []);

  const toggleComplete = useCallback(
    (questionId) => {
      const nextIds = completedIds.includes(questionId)
        ? completedIds.filter((id) => id !== questionId)
        : [...completedIds, questionId];

      persistCompletedIds(nextIds);
    },
    [completedIds, persistCompletedIds]
  );

  const questionsWithProgress = useMemo(
    () => getQuestionsWithProgress(completedIds),
    [completedIds]
  );

  const roadmap = useMemo(() => buildRoadmap(completedIds), [completedIds]);

  const difficultyCounts = useMemo(
    () => getDifficultyCounts(questionsWithProgress),
    [questionsWithProgress]
  );

  const solvedCount = useMemo(
    () => questionsWithProgress.filter((question) => question.done).length,
    [questionsWithProgress]
  );

  const completionPercent = useMemo(() => {
    if (!questionsWithProgress.length) return 0;
    return Math.round((solvedCount / questionsWithProgress.length) * 100);
  }, [questionsWithProgress.length, solvedCount]);

  return {
    isReady,
    completedIds,
    questionsWithProgress,
    roadmap,
    difficultyCounts,
    solvedCount,
    completionPercent,
    toggleComplete,
  };
}
