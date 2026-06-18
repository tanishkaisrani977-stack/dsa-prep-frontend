import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';

import { Header } from './src/components/Header';
import { Hero } from './src/components/Hero';
import { RevisionCloud } from './src/components/RevisionCloud';
import { RoadmapCard } from './src/components/RoadmapCard';
import { Sidebar } from './src/components/Sidebar';
import { questions, revisionSheets, roadmap } from './src/data/dsaData';
import { COLORS, SHADOW } from './src/theme';

export default function App() {
  const { width } = useWindowDimensions();
  const isCompact = width < 920;
  const styles = useMemo(() => createStyles(isCompact), [isCompact]);
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState('');

  const solved = questions.filter((item) => item.done).length;
  const filteredSections = useMemo(() => {
    if (!query.trim()) return roadmap;
    const normalizedQuery = query.toLowerCase();

    return roadmap
      .map((section) => ({
        ...section,
        questions: section.questions.filter((item) =>
          [item.name, item.topic, item.platform, item.company, item.difficulty]
            .join(' ')
            .toLowerCase()
            .includes(normalizedQuery)
        ),
      }))
      .filter((section) => section.questions.length || section.title.toLowerCase().includes(normalizedQuery));
  }, [query]);

  return (
    <SafeAreaView style={styles.safe}>
      <Header styles={styles} />
      <ScrollView contentContainerStyle={styles.page}>
        <Hero solved={solved} total={questions.length} styles={styles} />

        <View style={styles.contentGrid}>
          <View style={styles.mainColumn}>
            <View style={styles.toolbar}>
              <View style={styles.tabs}>
                <Text style={styles.tabActive}>All Problems</Text>
                <Text style={styles.tab}>Revision List</Text>
              </View>
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search problems..."
                placeholderTextColor="#9AA3B8"
                style={styles.search}
              />
            </View>

            {filteredSections.map((section, index) => (
              <RoadmapCard
                key={section.title}
                section={section}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                styles={styles}
              />
            ))}

            <RevisionCloud revisionSheets={revisionSheets} styles={styles} />
          </View>

          <Sidebar styles={styles} />
        </View>

        <View style={styles.footer}>
          <View>
            <Text style={styles.footerBrand}>DSA Preparation Tracker</Text>
            <Text style={styles.footerText}>Structured learning, smart revision, and consistent practice.</Text>
          </View>
          <Text style={styles.footerLink}>Privacy Policy</Text>
          <Text style={styles.footerLink}>Terms of Service</Text>
          <Text style={styles.footerLink}>Help Center</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(isCompact) {
  return StyleSheet.create({
    safe: { flex: 1, backgroundColor: COLORS.bg },
    header: {
      minHeight: 74,
      backgroundColor: COLORS.card,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.line,
      paddingHorizontal: isCompact ? 18 : 38,
      paddingVertical: isCompact ? 14 : 0,
      alignItems: isCompact ? 'flex-start' : 'center',
      flexDirection: isCompact ? 'column' : 'row',
      gap: isCompact ? 14 : 28,
    },
    logo: { fontSize: 22, fontWeight: '900', color: COLORS.blue },
    nav: { flexDirection: 'row', flexWrap: 'wrap', gap: isCompact ? 14 : 24, flex: isCompact ? 0 : 1 },
    navItem: { color: '#232637', fontSize: 15 },
    navActive: {
      color: COLORS.blue,
      fontWeight: '800',
      borderBottomWidth: 2,
      borderBottomColor: COLORS.blue,
      paddingBottom: 6,
    },
    primarySmall: { backgroundColor: COLORS.blue, paddingHorizontal: 22, paddingVertical: 12, borderRadius: 22 },
    primarySmallText: { color: '#fff', fontWeight: '700' },
    page: { padding: isCompact ? 18 : 38, gap: 28 },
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
    completionCard: {
      width: isCompact ? '100%' : 350,
      backgroundColor: COLORS.card,
      borderRadius: 16,
      padding: 22,
      gap: 18,
      borderWidth: 1,
      borderColor: COLORS.line,
      ...SHADOW,
    },
    rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    cardTitle: { color: COLORS.text, fontSize: 16, fontWeight: '800' },
    percentText: { color: COLORS.blue, fontWeight: '800', fontSize: 16 },
    progressTrack: { height: 7, borderRadius: 8, backgroundColor: '#E9EEFF', overflow: 'hidden' },
    progressFill: { height: '100%', borderRadius: 8, backgroundColor: COLORS.blue },
    legendRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    dot: { width: 9, height: 9, borderRadius: 5 },
    legendText: { color: COLORS.text, fontSize: 12, fontWeight: '700' },
    contentGrid: { flexDirection: isCompact ? 'column' : 'row', gap: 22, alignItems: 'flex-start' },
    mainColumn: { flex: 1, width: '100%', gap: 14 },
    sidebar: { width: isCompact ? '100%' : 350, gap: 20 },
    toolbar: {
      flexDirection: isCompact ? 'column' : 'row',
      justifyContent: 'space-between',
      alignItems: isCompact ? 'stretch' : 'center',
      gap: 18,
      marginBottom: 8,
    },
    tabs: { flexDirection: 'row', alignSelf: 'flex-start', backgroundColor: '#E9ECFA', padding: 5, borderRadius: 10 },
    tabActive: {
      backgroundColor: COLORS.card,
      color: COLORS.blue,
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 8,
      fontWeight: '800',
    },
    tab: { color: '#4C556B', paddingHorizontal: 18, paddingVertical: 10, fontWeight: '700' },
    search: {
      minWidth: isCompact ? 0 : 260,
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.line,
      borderRadius: 12,
      paddingHorizontal: 18,
      paddingVertical: 12,
      fontSize: 15,
    },
    topicCard: {
      backgroundColor: COLORS.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: COLORS.line,
      overflow: 'hidden',
    },
    lockedCard: { opacity: 0.55 },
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
    topicProgress: { width: isCompact ? '100%' : 150, gap: 7 },
    topicProgressTrack: { height: 6, borderRadius: 8, backgroundColor: '#E9EEFF', overflow: 'hidden' },
    topicProgressFill: { height: '100%', backgroundColor: COLORS.blue, borderRadius: 8 },
    solvedText: { color: COLORS.blue, fontSize: 11, fontWeight: '900', textAlign: 'right' },
    chevron: {
      color: COLORS.muted,
      fontSize: 18,
      width: 24,
      textAlign: 'center',
      position: isCompact ? 'absolute' : 'relative',
      right: isCompact ? 18 : 0,
      top: isCompact ? 18 : 0,
    },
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
    motivationCard: {
      minHeight: isCompact ? 250 : 330,
      borderRadius: 16,
      overflow: 'hidden',
      backgroundColor: COLORS.ink,
      padding: 24,
      justifyContent: 'flex-end',
    },
    quoteMark: { color: '#fff', fontSize: 40, fontWeight: '900' },
    quote: { color: '#fff', fontSize: 21, fontWeight: '900', lineHeight: 30, fontStyle: 'italic' },
    quoteLabel: { color: '#BFD2EA', marginTop: 18, fontSize: 12, fontWeight: '900', letterSpacing: 1 },
    sideCard: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, padding: 22, gap: 18 },
    sideIcon: { color: COLORS.blue, fontSize: 20, fontWeight: '900' },
    goalRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    ring: { width: 58, height: 58, borderRadius: 29, borderWidth: 5, alignItems: 'center', justifyContent: 'center' },
    ringText: { color: COLORS.text, fontSize: 12, fontWeight: '900' },
    goalTitle: { color: COLORS.text, fontWeight: '900', fontSize: 15 },
    goalSubtitle: { color: '#4B5265', fontSize: 12, marginTop: 3 },
    randomButton: { backgroundColor: COLORS.blue, borderRadius: 16, paddingVertical: 21, alignItems: 'center' },
    randomText: { color: '#fff', fontSize: 17, fontWeight: '800' },
    sideCardCentered: {
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.line,
      borderRadius: 16,
      padding: 26,
      alignItems: 'center',
      gap: 10,
    },
    assistIcon: { color: COLORS.blue, backgroundColor: COLORS.blueSoft, padding: 12, borderRadius: 22, overflow: 'hidden' },
    assistTitle: { color: COLORS.text, fontWeight: '900', fontSize: 15 },
    assistText: { color: '#4B5265', fontSize: 12, lineHeight: 18, textAlign: 'center' },
    revisionCard: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.line, borderRadius: 16, padding: 22, gap: 18 },
    chipGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    chip: { backgroundColor: COLORS.blueSoft, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8 },
    chipText: { color: COLORS.blue, fontWeight: '800', fontSize: 12 },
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
