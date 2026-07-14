import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { ROUTES } from '../constants/routes';
import { AchievementsScreen } from '../screens/AchievementsScreen';
import { AIMentorScreen } from '../screens/AIMentorScreen';
import { BookmarksScreen } from '../screens/BookmarksScreen';
import { ContestsScreen } from '../screens/ContestsScreen';
import { DashboardScreen } from '../screens/DashboardScreen';
import { LandingScreen } from '../screens/LandingScreen';
import { LeaderboardScreen } from '../screens/LeaderboardScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { MockInterviewScreen } from '../screens/MockInterviewScreen';
import { NotesScreen } from '../screens/NotesScreen';
import { PricingScreen } from '../screens/PricingScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { QuestionsScreen } from '../screens/QuestionsScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { RoadmapScreen } from '../screens/RoadmapScreen';

const Stack = createNativeStackNavigator();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={ROUTES.DASHBOARD}
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        {/* Core app screens */}
        <Stack.Screen name={ROUTES.DASHBOARD} component={DashboardScreen} />
        <Stack.Screen name={ROUTES.ROADMAP} component={RoadmapScreen} />
        <Stack.Screen name={ROUTES.QUESTIONS} component={QuestionsScreen} />
        <Stack.Screen name={ROUTES.AI_MENTOR} component={AIMentorScreen} />

        {/* New screens */}
        <Stack.Screen name={ROUTES.LANDING} component={LandingScreen} />
        <Stack.Screen name={ROUTES.PROFILE} component={ProfileScreen} />
        <Stack.Screen name={ROUTES.PRICING} component={PricingScreen} />
        <Stack.Screen name={ROUTES.BOOKMARKS} component={BookmarksScreen} />
        <Stack.Screen name={ROUTES.NOTES} component={NotesScreen} />
        <Stack.Screen name={ROUTES.LEADERBOARD} component={LeaderboardScreen} />
        <Stack.Screen name={ROUTES.ACHIEVEMENTS} component={AchievementsScreen} />
        <Stack.Screen name={ROUTES.MOCK_INTERVIEW} component={MockInterviewScreen} />
        <Stack.Screen name={ROUTES.CONTESTS} component={ContestsScreen} />

        {/* Auth screens */}
        <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
        <Stack.Screen name={ROUTES.REGISTER} component={RegisterScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}