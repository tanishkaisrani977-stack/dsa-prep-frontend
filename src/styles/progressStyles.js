import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createProgressStyles(isCompact) {
  return StyleSheet.create({
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardTitle: { color: COLORS.text, fontSize: 16, fontWeight: '800' },
    percentText: { color: COLORS.blue, fontWeight: '800', fontSize: 16 },
    progressTrack: { height: 7, borderRadius: 8, backgroundColor: '#E9EEFF', overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 8, backgroundColor: COLORS.blue },
    legendRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    dot: { width: 9, height: 9, borderRadius: 5 },
    legendText: { color: COLORS.text, fontSize: 12, fontWeight: '700' },
    topicProgress: { width: isCompact ? '100%' : 150, gap: 7 },
    topicProgressTrack: { height: 6, borderRadius: 8, backgroundColor: '#E9EEFF', overflow: 'hidden' },
    topicProgressFill: { height: '100%', backgroundColor: COLORS.blue, borderRadius: 8 },
    solvedText: { color: COLORS.blue, fontSize: 11, fontWeight: '900', textAlign: 'right' },
    goalRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    ring: { width: 58, height: 58, borderRadius: 29, borderWidth: 5, alignItems: 'center', justifyContent: 'center' },
    ringText: { color: COLORS.text, fontSize: 12, fontWeight: '900' },
    goalTitle: { color: COLORS.text, fontWeight: '900', fontSize: 15 },
    goalSubtitle: { color: '#4B5265', fontSize: 12, marginTop: 3 },
  });
}