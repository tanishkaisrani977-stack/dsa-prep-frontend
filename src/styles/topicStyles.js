

import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createTopicStyles(isCompact) {
  return StyleSheet.create({
    topicTop: {
      flexDirection: isCompact ? 'column' : 'row',
      alignItems: isCompact ? 'flex-start' : 'center',
      padding: 22,
      gap: 16,
    },
    topicIcon: {
      width: 38,
      height: 38,
      borderRadius: 10,
      backgroundColor: COLORS.blueSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    topicIconText: { color: COLORS.blue, fontWeight: '900', fontSize: 18 },
    topicInfo: { flex: 1 },
    topicTitle: { color: COLORS.text, fontSize: 18, fontWeight: '800' },
    topicSubtitle: { color: '#4B5265', marginTop: 4, fontSize: 13, fontWeight: '600' },
    chevron: {
      color: COLORS.muted,
      fontSize: 18,
      width: 24,
      textAlign: 'center',
      position: isCompact ? 'absolute' : 'relative',
      right: isCompact ? 18 : 0,
      top: isCompact ? 18 : 0,
    },
  });
}