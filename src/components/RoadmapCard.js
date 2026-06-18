import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../theme';

function Difficulty({ value, styles }) {
  const color = value === 'Easy' ? COLORS.green : value === 'Medium' ? COLORS.yellow : COLORS.red;

  return (
    <View style={[styles.difficulty, { backgroundColor: `${color}22` }]}>
      <Text style={[styles.difficultyText, { color }]}>{value}</Text>
    </View>
  );
}

function QuestionRow({ question, styles }) {
  return (
    <View style={styles.questionRow}>
      <Text style={[styles.check, question.done && styles.checkDone]}>{question.done ? '✓' : ''}</Text>
      <View style={styles.questionMain}>
        <Text style={styles.questionName}>{question.name}</Text>
        <Text style={styles.questionMeta}>{question.platform} • {question.topic}</Text>
      </View>
      <Difficulty value={question.difficulty} styles={styles} />
      <Text style={styles.companyText}>{question.company}</Text>
    </View>
  );
}

export function RoadmapCard({ section, isOpen, onToggle, styles }) {
  const percent = Math.round((section.solved / section.total) * 100);

  return (
    <View style={[styles.topicCard, section.locked && styles.lockedCard]}>
      <TouchableOpacity style={styles.topicTop} onPress={onToggle} activeOpacity={0.8}>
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
            <QuestionRow key={question.name} question={question} styles={styles} />
          ))}
        </View>
      )}
    </View>
  );
}
