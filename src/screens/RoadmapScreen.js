import React, { useMemo, useState } from 'react';
import { Text, View } from 'react-native';

import { Footer } from '../components/Footer';
import { RoadmapCard } from '../components/RoadmapCard';
import { ScreenShell } from '../components/ScreenShell';
import { useProgressContext } from '../context/ProgressContext';
import { useDashboardStyles } from '../styles/dashboardStyles';

export function RoadmapScreen() {
  const styles = useDashboardStyles();
  const { roadmap, toggleComplete } = useProgressContext();
  const [openIndex, setOpenIndex] = useState(0);

  const unlockedSections = useMemo(() => roadmap.filter((section) => !section.locked), [roadmap]);
  const totalSolved = useMemo(
    () => unlockedSections.reduce((sum, section) => sum + section.solved, 0),
    [unlockedSections]
  );
  const totalProblems = useMemo(
    () => unlockedSections.reduce((sum, section) => sum + section.total, 0),
    [unlockedSections]
  );

  return (
    <ScreenShell>
      <View style={styles.screenIntro}>
        <Text style={styles.title}>Your DSA Roadmap</Text>
        <Text style={styles.screenSubtitle}>
          Follow the structured path from foundations to advanced interview topics. You have completed{' '}
          {totalSolved} of {totalProblems} problems across unlocked phases.
        </Text>
      </View>

      {roadmap.map((section, index) => (
        <RoadmapCard
          key={section.title}
          section={section}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
          onToggleComplete={toggleComplete}
          styles={styles}
        />
      ))}

      <Footer styles={styles} />
    </ScreenShell>
  );
}
