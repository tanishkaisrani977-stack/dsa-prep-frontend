import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { SearchBar } from '../components/common';
import { Footer } from '../components/Footer';
import { QuestionList } from '../components/QuestionList';
import { ScreenShell } from '../components/ScreenShell';
import { useProgressContext } from '../context/ProgressContext';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { SEARCH_PLACEHOLDER } from '../constants/app';

export function QuestionsScreen() {
  const styles = useDashboardStyles();
  const { questionsWithProgress, toggleComplete } = useProgressContext();
  const [query, setQuery] = useState('');

  const filteredQuestions = useMemo(() => {
    if (!query.trim()) return questionsWithProgress;

    const normalizedQuery = query.toLowerCase();
    return questionsWithProgress.filter((question) =>
      [question.name, question.topic, question.platform, question.company, question.difficulty]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query, questionsWithProgress]);

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Question Bank</Text>
        <Text style={styles.screenSubtitle}>
          Browse and track every problem in your preparation bank. Mark problems complete as you solve them.
        </Text>
      </View>

      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder={SEARCH_PLACEHOLDER}
        style={styles.search}
      />

      <QuestionList
        questions={filteredQuestions}
        styles={styles}
        onToggleComplete={toggleComplete}
        emptyMessage="No questions match your search. Try another keyword."
      />

      <Footer styles={styles} />
    </ScreenShell>
  );
}