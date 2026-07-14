import React, { useMemo } from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

export function RevisionList({ revisionSheets, questions, styles }) {
  const revisionItems = useMemo(
    () =>
      revisionSheets.map((topic) => {
        const relatedQuestions = questions.filter(
          (question) =>
            question.topic.toLowerCase().includes(topic.toLowerCase()) ||
            topic.toLowerCase().includes(question.topic.split(',')[0].trim().toLowerCase())
        );
        const solved = relatedQuestions.filter((question) => question.done).length;

        return {
          topic,
          total: relatedQuestions.length,
          solved,
        };
      }),
    [questions, revisionSheets]
  );

  return (
    <View style={styles.revisionCard}>
      <Text style={styles.cardTitle}>Revision List</Text>
      {revisionItems.map((item) => (
        <View key={item.topic} style={styles.revisionListItem}>
          <Text style={styles.revisionListLabel}>{item.topic}</Text>
          <Text style={styles.revisionListMeta}>
            {item.total ? `${item.solved}/${item.total} reviewed` : 'Coming soon'}
          </Text>
        </View>
      ))}
    </View>
  );
}

RevisionList.propTypes = {
  revisionSheets: PropTypes.arrayOf(PropTypes.string).isRequired,
  questions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string,
      topic: PropTypes.string,
      done: PropTypes.bool,
    })
  ).isRequired,
  styles: PropTypes.object.isRequired,
};