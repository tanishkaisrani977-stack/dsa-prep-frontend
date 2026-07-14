import React, { useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

import { EmptyState, SearchBar } from '../components/common';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { RevisionCloud } from '../components/RevisionCloud';
import { RevisionList } from '../components/RevisionList';
import { RoadmapCard } from '../components/RoadmapCard';
import { ScreenShell } from '../components/ScreenShell';
import { Sidebar } from '../components/Sidebar';
import { useProgressContext } from '../context/ProgressContext';
import { revisionSheets } from '../data/dsaData';
import { useDashboardStyles } from '../styles/dashboardStyles';
import { findSectionIndexForQuestion } from '../utils/progressUtils';
import {
  SEARCH_PLACEHOLDER,
  EMPTY_SEARCH_TITLE,
  EMPTY_SEARCH_MESSAGE,
  ALL_PROBLEMS_TAB,
  REVISION_LIST_TAB,
} from '../constants/app';

export function DashboardScreen() {
  const styles = useDashboardStyles();
  const {
    roadmap,
    questionsWithProgress,
    difficultyCounts,
    solvedCount,
    completionPercent,
    toggleComplete,
  } = useProgressContext();

  const [openSectionTitle, setOpenSectionTitle] = useState(roadmap[0]?.title ?? null);
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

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
      .filter(
        (section) => section.questions.length || section.title.toLowerCase().includes(normalizedQuery)
      );
  }, [query, roadmap]);

  const handleRandomProblem = () => {
    const unsolved = questionsWithProgress.filter((question) => !question.done);
    const pool = unsolved.length ? unsolved : questionsWithProgress;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const sectionIndex = findSectionIndexForQuestion(roadmap, picked.id);
    const section = sectionIndex >= 0 ? roadmap[sectionIndex] : null;

    setActiveTab('all');
    setQuery(picked.name);
    setOpenSectionTitle(section?.title ?? null);
  };

  return (
    <ScreenShell>
      <Hero
        solved={solvedCount}
        total={questionsWithProgress.length}
        difficultyCounts={difficultyCounts}
        styles={styles}
      />

      <View style={styles.contentGrid}>
        <View style={styles.mainColumn}>
          <View style={styles.toolbar}>
            <View style={styles.tabs} accessibilityRole="tablist">
              <TouchableOpacity
                onPress={() => setActiveTab('all')}
                accessibilityRole="tab"
                accessibilityState={{ selected: activeTab === 'all' }}
                accessibilityLabel="Show all problems"
              >
                <Text style={activeTab === 'all' ? styles.tabActive : styles.tab}>{ALL_PROBLEMS_TAB}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setActiveTab('revision')}
                accessibilityRole="tab"
                accessibilityState={{ selected: activeTab === 'revision' }}
                accessibilityLabel="Show revision list"
              >
                <Text style={activeTab === 'revision' ? styles.tabActive : styles.tab}>{REVISION_LIST_TAB}</Text>
              </TouchableOpacity>
            </View>
            {activeTab === 'all' && (
              <SearchBar
                value={query}
                onChangeText={setQuery}
                placeholder={SEARCH_PLACEHOLDER}
                style={styles.search}
              />
            )}
          </View>

          {activeTab === 'all' ? (
            <>
              {filteredSections.length === 0 ? (
                <EmptyState
                  title={EMPTY_SEARCH_TITLE}
                  message={EMPTY_SEARCH_MESSAGE}
                />
              ) : (
                filteredSections.map((section) => (
                  <RoadmapCard
                    key={section.title}
                    section={section}
                    isOpen={openSectionTitle === section.title}
                    onToggle={() =>
                      setOpenSectionTitle(openSectionTitle === section.title ? null : section.title)
                    }
                    onToggleComplete={toggleComplete}
                    styles={styles}
                  />
                ))
              )}

              <RevisionCloud revisionSheets={revisionSheets} styles={styles} />
            </>
          ) : (
            <>
              <RevisionList revisionSheets={revisionSheets} questions={questionsWithProgress} styles={styles} />
              <RevisionCloud revisionSheets={revisionSheets} styles={styles} />
            </>
          )}
        </View>

        <Sidebar
          styles={styles}
          solvedCount={solvedCount}
          totalCount={questionsWithProgress.length}
          completionPercent={completionPercent}
          onRandomProblem={handleRandomProblem}
        />
      </View>

      <Footer styles={styles} />
    </ScreenShell>
  );
}