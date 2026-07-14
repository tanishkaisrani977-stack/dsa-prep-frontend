import { StyleSheet } from 'react-native';

import { COLORS, SHADOW } from '../theme';

export function createCardStyles(isCompact) {
  return StyleSheet.create({
    topicCard: {
      backgroundColor: COLORS.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: COLORS.line,
      overflow: 'hidden',
    },
    lockedCard: { opacity: 0.55 },
    sideCard: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, padding: 22, gap: 18 },
    sideCardCentered: {
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.line,
      borderRadius: 16,
      padding: 26,
      alignItems: 'center',
      gap: 10,
    },
    revisionCard: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, padding: 22, gap: 18 },
    questionListCard: {
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.line,
      borderRadius: 16,
      overflow: 'hidden',
    },
    motivationCard: {
      minHeight: isCompact ? 250 : 330,
      borderRadius: 16,
      overflow: 'hidden',
      backgroundColor: COLORS.ink,
      padding: 24,
      justifyContent: 'flex-end',
    },
  });
}