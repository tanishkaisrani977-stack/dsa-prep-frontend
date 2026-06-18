import React from 'react';
import { Text, View } from 'react-native';

export function RevisionCloud({ revisionSheets, styles }) {
  return (
    <View style={styles.revisionCard}>
      <Text style={styles.cardTitle}>Revision Sheets</Text>
      <View style={styles.chipGrid}>
        {revisionSheets.map((topic) => (
          <View key={topic} style={styles.chip}>
            <Text style={styles.chipText}>{topic}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
