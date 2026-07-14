import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createLayoutStyles(isCompact) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.bg },
    page: { padding: isCompact ? 18 : 38, gap: 28 },
    contentGrid: { flexDirection: isCompact ? 'column' : 'row', gap: 22, alignItems: 'flex-start' },
    mainColumn: { flex: 1, width: '100%', gap: 14 },
    sidebar: { width: isCompact ? '100%' : 350, gap: 20 },
    screenIntro: { gap: 8, marginBottom: 8 },
    screenSubtitle: { color: '#4B5265', fontSize: 15, lineHeight: 24 },
    footer: {
      marginTop: 44,
      borderTopWidth: 1,
      borderTopColor: COLORS.line,
      paddingTop: 28,
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 24,
      flexWrap: 'wrap',
    },
    footerBrand: { color: COLORS.blue, fontSize: 22, fontWeight: '900' },
    footerText: { color: '#4B5265', marginTop: 10, maxWidth: 360, lineHeight: 22 },
    footerLink: { color: '#4B5265', fontWeight: '700', marginTop: 10 },
  });
}