import { StyleSheet } from 'react-native';

import { COLORS } from '../theme';

export function createTableStyles(isCompact) {
  return StyleSheet.create({
    table: { borderTopWidth: 1, borderTopColor: COLORS.line, paddingBottom: 14 },
    tableHead: {
      flexDirection: 'row',
      paddingHorizontal: isCompact ? 18 : 28,
      paddingVertical: 16,
      display: isCompact ? 'none' : 'flex',
    },
    thStatus: { width: 86, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    thProblem: { flex: 1.4, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    thDifficulty: { width: 116, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    thCompany: { flex: 1, color: COLORS.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1 },
    questionRow: {
      flexDirection: isCompact ? 'column' : 'row',
      alignItems: isCompact ? 'flex-start' : 'center',
      paddingHorizontal: isCompact ? 18 : 28,
      paddingVertical: 13,
      borderTopWidth: 1,
      borderTopColor: '#F0F2F8',
      gap: isCompact ? 8 : 0,
    },
    check: {
      width: 22,
      height: 22,
      borderRadius: 5,
      borderWidth: 1,
      borderColor: '#CFD6EA',
      marginRight: isCompact ? 0 : 64,
      textAlign: 'center',
      color: '#fff',
      fontWeight: '900',
      lineHeight: 20,
    },
    checkDone: { backgroundColor: COLORS.blue, borderColor: COLORS.blue },
    questionMain: { flex: 1.4 },
    questionName: { color: COLORS.blue, fontSize: 15, fontWeight: '800' },
    questionMeta: { color: COLORS.muted, marginTop: 3, fontSize: 12 },
    difficulty: { width: 86, borderRadius: 12, paddingVertical: 5, alignItems: 'center', marginRight: isCompact ? 0 : 30 },
    difficultyText: { fontSize: 12, fontWeight: '900' },
    companyText: { flex: 1, color: '#4D566B', fontSize: 12, fontWeight: '700' },
  });
}