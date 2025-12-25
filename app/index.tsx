import { useQuery } from '@tanstack/react-query';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { OnboardingScreen } from '@/pages/onboarding/OnboardingScreen';
import { Text } from '@/components/ui/text';
import { BABY_PROFILE_QUERY_KEY, BABY_PROFILES_QUERY_KEY } from '@/constants/query-keys';

import { useLocalization } from '@/localization/LocalizationProvider';

/**
 * App entry screen that handles general routing logic.
 * Determines whether to show onboarding, profile selection, or main app.
 */
export default function AppScreen() {
  const { t } = useLocalization();
  const router = useRouter();




  // No profiles exist or testing onboarding, show onboarding
  return (
    <OnboardingScreen
      onComplete={() => {
        router.replace('/(tabs)/tracking');
      }}
    />
  );
}
