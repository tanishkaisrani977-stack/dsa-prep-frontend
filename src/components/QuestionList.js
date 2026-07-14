import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';

import { Difficulty } from './common/Difficulty';
import { EmptyState } from './common/EmptyState';
import { EMPTY_QUESTIONS_TITLE, EMPTY_QUESTIONS_MESSAGE } from '../constants/app';

export function QuestionList({ questions, styles, onToggleComplete, emptyMessage }) {
  if (!questions.length) {
    return (
      <EmptyState
        title={EMPTY_QUESTIONS_TITLE}
        message={emptyMessage || EMPTY_QUESTIONS_MESSAGE}
      />
    );
  }

  return (
    <View style={styles.questionListCard}>
      <View style={styles.tableHead}>
        <Text style={styles.thStatus}>STATUS</Text>
        <Text style={styles.thProblem}>PROBLEM</Text>
        <Text style={styles.thDifficulty}>DIFFICULTY</Text>
        <Text style={styles.thCompany}>COMPANIES</Text>
      </View>
      {questions.map((question) => (
        <View key={question.id} style={styles.questionRow}>
          <TouchableOpacity
            onPress={() => onToggleComplete(question.id)}
            accessibilityRole="checkbox"
            accessibilityLabel={`Mark ${question.name} as ${question.done ? 'incomplete' : 'complete'}`}
            accessibilityState={{ checked: question.done }}
          >
            <Text style={[styles.check, question.done && styles.checkDone]}>{question.done ? '✓' : ''}</Text>
          </TouchableOpacity>
          <View style={styles.questionMain}>
            <Text style={styles.questionName}>{question.name}</Text>
            <Text style={styles.questionMeta}>
              {question.platform} • {question.topic}
            </Text>
          </View>
          <Difficulty value={question.difficulty} styles={styles} />
          <Text style={styles.companyText}>{question.company}</Text>
        </View>
      ))}
    </View>
  );
}

QuestionList.propTypes = {
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      platform: PropTypes.string,
      topic: PropTypes.string,
      difficulty: PropTypes.string,
      company: PropTypes.string,
      done: PropTypes.bool,
    })
  ).isRequired,
  styles: PropTypes.object.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
  emptyMessage: PropTypes.string,
};