import React, { useMemo } from 'react';
import { Text, View } from 'react-native';

import { EmptyState } from '../components/common';
import { Footer } from '../components/Footer';
import { QuestionList } from '../components/QuestionList';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { useProgressContext } from '../context/ProgressContext';

export function BookmarksScreen() {
  const styles = useDashboardStyles();
  const { questionsWithProgress, toggleComplete } = useProgressContext();

  // In Phase 4, bookmarks come from the backend.
  // For now, show completed problems as a proxy.
  const bookmarkedQuestions = useMemo(
    () => questionsWithProgress.filter((q) => q.done),
    [questionsWithProgress]
  );

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Bookmarks</Text>
        <Text style={styles.screenSubtitle}>Your saved problems for quick access and revision.</Text>
      </View>

      {bookmarkedQuestions.length === 0 ? (
        <EmptyState
          title="No bookmarks yet"
          message="Mark problems as complete or use the bookmark feature to save them here."
          icon="⌕"
        />
      ) : (
        <QuestionList
          questions={bookmarkedQuestions}
          styles={styles}
          onToggleComplete={toggleComplete}
          emptyMessage="No bookmarked problems yet."
        />
      )}

      <Footer styles={styles} />
    </ScreenShell>
  );
}