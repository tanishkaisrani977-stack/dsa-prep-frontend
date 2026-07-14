import React from 'react';
import { Text, View } from 'react-native';
import PropTypes from 'prop-types';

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

RevisionCloud.propTypes = {
  revisionSheets: PropTypes.arrayOf(PropTypes.string).isRequired,
  styles: PropTypes.object.isRequired,
};