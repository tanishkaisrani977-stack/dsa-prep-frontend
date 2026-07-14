import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';

import { Button, Card, EmptyState } from '../components/common';
import { Footer } from '../components/Footer';
import { ScreenShell } from '../components/ScreenShell';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { COLORS } from '../theme';

// In-memory notes for Phase 4. Will be replaced with backend storage.
const SAMPLE_NOTES = [
  { id: '1', title: 'Two Sum Approach', body: 'Use hash map for O(n) solution.', updatedAt: '2 days ago' },
  { id: '2', title: 'Binary Search Template', body: 'while (left <= right) { mid = left + (right-left)/2; }', updatedAt: '5 days ago' },
];

export function NotesScreen() {
  const styles = useDashboardStyles();
  const [notes] = useState(SAMPLE_NOTES);

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Notes</Text>
        <Text style={styles.screenSubtitle}>Save your insights, approaches, and code templates.</Text>
      </View>

      {notes.length === 0 ? (
        <EmptyState
          title="No notes yet"
          message="Start adding notes to remember key concepts and approaches."
          icon="≡"
        />
      ) : (
        <View style={{ gap: 16 }}>
          {notes.map((note) => (
            <Card key={note.id} variant="default" title={note.title}>
              <Text style={{ color: '#4B5265', fontSize: 13, lineHeight: 20, marginBottom: 8 }}>
                {note.body}
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={{ color: COLORS.muted, fontSize: 11, fontWeight: '700' }}>{note.updatedAt}</Text>
                <Button title="Edit" onPress={() => {}} variant="ghost" size="sm" />
              </View>
            </Card>
          ))}
          <Button title="+ Add New Note" onPress={() => {}} variant="secondary" fullWidth />
        </View>
      )}

      <Footer styles={styles} />
    </ScreenShell>
  );
}