import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createHeroStyles(isCompact) {
  return StyleSheet.create({
    heroGrid: { flexDirection: isCompact ? 'column' : 'row', gap: 24, alignItems: isCompact ? 'stretch' : 'center' },
    heroCopy: { flex: 1 },
    metaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginBottom: 10 },
    badge: {
      color: COLORS.blue,
      backgroundColor: COLORS.blueSoft,
      paddingHorizontal: 12,
      paddingVertical: 5,
      borderRadius: 14,
      fontSize: 11,
      fontWeight: '800',
    },
    metaText: { color: COLORS.muted, fontSize: 12, fontWeight: '700' },
    title: { color: COLORS.text, fontSize: isCompact ? 26 : 30, fontWeight: '900', marginBottom: 12 },
    lead: { color: '#4B5265', fontSize: 17, lineHeight: 27, maxWidth: 720 },
  });
}