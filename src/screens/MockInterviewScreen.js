import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { Button, Card, EmptyState } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { COLORS } from '../theme';

const TOPICS = ['Arrays', 'Strings', 'Trees', 'Dynamic Programming', 'Graphs', 'Binary Search'];

export function MockInterviewScreen() {
  const styles = useDashboardStyles();
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isActive, setIsActive] = useState(false);

  const handleStartInterview = () => {
    setIsActive(true);
    // In future phases, this will connect to the AI backend
  };

  if (isActive) {
    return (
      <ScreenShell>
        <View style={styles.screenIntro}>
          <Text style={styles.title}>Mock Interview</Text>
          <Text style={styles.screenSubtitle}>
            AI-powered interview session in progress. Backend integration coming soon.
          </Text>
        </View>

        <Card variant="elevated" title="Interview Session">
          <Text style={{ color: '#4B5265', fontSize: 14, lineHeight: 22, marginBottom: 16 }}>
            The AI interviewer will present problems, evaluate your solutions, and provide feedback on
            optimization, time complexity, and space complexity.
          </Text>
          <Button
            title="End Session"
            onPress={() => {
              setIsActive(false);
              setSelectedTopic(null);
            }}
            variant="danger"
            fullWidth
          />
        </Card>

        <Footer styles={styles} />
      </ScreenShell>
    );
  }

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Mock Interview</Text>
        <Text style={styles.screenSubtitle}>
          Practice with AI-powered mock interviews. Select a topic to begin.
        </Text>
      </View>

      <Card title="Select Topic" variant="elevated">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
          {TOPICS.map((topic) => (
            <Button
              key={topic}
              title={topic}
              onPress={() => setSelectedTopic(topic)}
              variant={selectedTopic === topic ? 'primary' : 'secondary'}
              size="sm"
            />
          ))}
        </View>

        {selectedTopic ? (
          <View style={{ gap: 12 }}>
            <Text style={{ color: COLORS.text, fontWeight: '700' }}>
              Ready to practice {selectedTopic}?
            </Text>
            <Text style={{ color: '#4B5265', fontSize: 13, lineHeight: 20 }}>
              You will be given problems related to {selectedTopic}. The AI will evaluate your approach and
              provide feedback.
            </Text>
            <Button title="Start Interview" onPress={handleStartInterview} fullWidth />
          </View>
        ) : (
          <EmptyState
            title="Select a topic above"
            message="Choose a topic to start your mock interview session."
            icon="▤"
          />
        )}
      </Card>

      <Footer styles={styles} />
    </ScreenShell>
  );
}