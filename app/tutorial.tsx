import React, { useRef, useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  TouchableOpacity,
  Platform,
  Text,
} from 'react-native';
import PagerView from 'react-native-pager-view';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/context/ThemeContext';
import { Image } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import BackgroundPattern from '@/components/ui/BackgroundPattern';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const tutorialPages = [
  {
    id: 'step1',
    title: 'PLACE ON\nFOREHEAD',
    body: 'Hold the phone in landscape mode and stick it flat against your forehead with the screen facing your friends. They will describe or act out the words!',
    emoji: '🙆‍♂️',
    cardColor: Colors.tokens.shengViolet,
    pattern: 'dots' as const,
  },
  {
    id: 'step2',
    title: 'TILT DOWN FOR\nCORRECT ✅',
    body: 'When your crew shouts the correct answer, tilt the phone DOWN (screen facing the ground) to log the guess, play a chime, and score +10 points!',
    emoji: '⬇️',
    cardColor: Colors.tokens.nairobiLime,
    pattern: 'grid' as const,
  },
  {
    id: 'step3',
    title: 'TILT UP TO\nSKIP ⏭️',
    body: 'Stuck on a tricky word? Don\'t waste time! Just tilt the phone UP (screen facing the sky) to pass/skip the word and move straight to the next.',
    emoji: '⬆️',
    cardColor: Colors.tokens.bodaYellow,
    pattern: 'crosshatch' as const,
  },
];

export default function TutorialScreen() {
  const { colors, theme } = useTheme();
  const pagerRef = useRef<PagerView>(null);
  const [activePage, setActivePage] = useState(0);
  const isDark = theme === 'dark';

  const onPageSelected = useCallback((e: { nativeEvent: { position: number } }) => {
    setActivePage(e.nativeEvent.position);
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
  }, []);

  const handleFinish = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    router.back();
  }, []);

  const handleNext = useCallback(() => {
    if (activePage < tutorialPages.length - 1) {
      pagerRef.current?.setPage(activePage + 1);
    } else {
      handleFinish();
    }
  }, [activePage, handleFinish]);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <TouchableOpacity
            style={[
              styles.backButton,
              {
                backgroundColor: colors.cardBackground,
                borderColor: colors.border,
                shadowColor: colors.border,
              },
            ]}
            onPress={() => router.back()}
          >
            <ThemedText type="heading" style={styles.backButtonText}>
              ← BACK
            </ThemedText>
          </TouchableOpacity>
          <ThemedText type="heading" style={[styles.headerTitle, { color: colors.text }]}>
            HOW TO PLAY
          </ThemedText>
          {/* balance layout */}
          <View style={{ width: 80 }} />
        </View>

        {/* Pager */}
        <PagerView
          ref={pagerRef}
          style={styles.pager}
          initialPage={0}
          onPageSelected={onPageSelected}
        >
          {tutorialPages.map((page, index) => {
            const pageCardColor = page.cardColor;
            const isLimeOrYellow = pageCardColor === Colors.tokens.nairobiLime || pageCardColor === Colors.tokens.bodaYellow;
            const cardTextColor = isLimeOrYellow ? Colors.tokens.ink : '#FFFFFF';

            return (
              <View style={styles.pageContainer} key={page.id}>
                {/* Background pattern */}
                <BackgroundPattern
                  variant={page.pattern}
                  opacity={isDark ? 0.04 : 0.07}
                  color={isDark ? '#FFFFFF' : '#0F0F0F'}
                  isDark={isDark}
                />

                {/* Illustration Card */}
                <View
                  style={[
                    styles.tutorialCard,
                    {
                      backgroundColor: pageCardColor,
                      borderColor: colors.border,
                      shadowColor: colors.border,
                      transform: [{ rotate: `${(index % 2 === 0 ? -3 : 3)}deg` }],
                    },
                  ]}
                >
                  <Text style={styles.cardEmoji}>{page.emoji}</Text>
                </View>

                {/* Instructions */}
                <View style={styles.textSection}>
                  <ThemedText
                    type="display"
                    style={[styles.pageTitle, { color: colors.text }]}
                  >
                    {page.title}
                  </ThemedText>
                  <ThemedText
                    type="body"
                    style={[styles.pageBody, { color: colors.textMuted }]}
                  >
                    {page.body}
                  </ThemedText>
                </View>
              </View>
            );
          })}
        </PagerView>

        {/* Footer controls */}
        <View style={styles.footer}>
          {/* Progress Indicators */}
          <View style={styles.indicatorContainer}>
            {tutorialPages.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  {
                    backgroundColor: i === activePage ? colors.primary : colors.muted,
                    width: i === activePage ? 24 : 10,
                  },
                ]}
              />
            ))}
          </View>

          {/* Action button */}
          <TouchableOpacity
            style={[
              styles.actionButton,
              {
                backgroundColor: colors.primary,
                borderColor: colors.border,
                shadowColor: colors.border,
              },
            ]}
            onPress={handleNext}
          >
            <ThemedText type="display" style={styles.actionButtonText}>
              {activePage === tutorialPages.length - 1 ? 'GOT IT! 🎮' : 'NEXT →'}
            </ThemedText>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 3,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  backButtonText: {
    fontSize: 12,
  },
  headerTitle: {
    fontSize: 18,
    letterSpacing: 1,
  },
  pager: {
    flex: 1,
  },
  pageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  tutorialCard: {
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.7,
    borderRadius: 16,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
    marginBottom: 40,
  },
  cardEmoji: {
    fontSize: 90,
  },
  textSection: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 10,
  },
  pageTitle: {
    fontSize: 28,
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 16,
    letterSpacing: 1,
  },
  pageBody: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    gap: 20,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    height: 10,
    borderRadius: 5,
  },
  actionButton: {
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 3,
    alignItems: 'center',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    letterSpacing: 1,
  },
});
