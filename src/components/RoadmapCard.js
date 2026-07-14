import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import PropTypes from 'prop-types';

import { Difficulty } from './common/Difficulty';

function QuestionRow({ question, styles, onToggleComplete }) {
  return (
    <View style={styles.questionRow}>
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
  );
}

QuestionRow.propTypes = {
  question: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    platform: PropTypes.string,
    topic: PropTypes.string,
    difficulty: PropTypes.string,
    company: PropTypes.string,
    done: PropTypes.bool,
  }).isRequired,
  styles: PropTypes.object.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
};

export function RoadmapCard({ section, isOpen, onToggle, styles, onToggleComplete }) {
  const percent = section.total ? Math.round((section.solved / section.total) * 100) : 0;

  return (
    <View style={[styles.topicCard, section.locked && styles.lockedCard]}>
      <TouchableOpacity
        style={styles.topicTop}
        onPress={onToggle}
        activeOpacity={0.8}
        accessibilityRole="button"
        accessibilityLabel={`${isOpen ? 'Collapse' : 'Expand'} ${section.title}`}
        accessibilityState={{ expanded: isOpen }}
      >
        <View style={styles.topicIcon}>
          <Text style={styles.topicIconText}>{section.icon}</Text>
        </View>
        <View style={styles.topicInfo}>
          <Text style={styles.topicTitle}>{section.title}</Text>
          <Text style={styles.topicSubtitle}>{section.subtitle}</Text>
        </View>
        <View style={styles.topicProgress}>
          <View style={styles.topicProgressTrack}>
            <View style={[styles.topicProgressFill, { width: `${percent}%` }]} />
          </View>
          <Text style={styles.solvedText}>
            {section.locked ? 'LOCKED' : `${section.solved}/${section.total} SOLVED`}
          </Text>
        </View>
        <Text style={styles.chevron}>{section.locked ? '🔒' : isOpen ? '⌃' : '⌄'}</Text>
      </TouchableOpacity>

      {isOpen && !section.locked && (
        <View style={styles.table}>
          <View style={styles.tableHead}>
            <Text style={styles.thStatus}>STATUS</Text>
            <Text style={styles.thProblem}>PROBLEM</Text>
            <Text style={styles.thDifficulty}>DIFFICULTY</Text>
            <Text style={styles.thCompany}>COMPANIES</Text>
          </View>
          {section.questions.map((question) => (
            <QuestionRow
              key={question.id}
              question={question}
              styles={styles}
              onToggleComplete={onToggleComplete}
            />
          ))}
        </View>
      )}
    </View>
  );
}

RoadmapCard.propTypes = {
  section: PropTypes.shape({
    icon: PropTypes.string,
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string,
    locked: PropTypes.bool,
    solved: PropTypes.number,
    total: PropTypes.number,
    questions: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
      })
    ),
  }).isRequired,
  isOpen: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  styles: PropTypes.object.isRequired,
  onToggleComplete: PropTypes.func.isRequired,
};