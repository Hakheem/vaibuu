import React from 'react';
import { StyleSheet, View, ScrollView, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/context/ThemeContext';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { StickerCard } from '@/components/StickerCard';
import { ShiftingButton } from '@/components/ShiftingButton';
import { Colors } from '@/constants/theme';

// Halftone dot pattern
const HALFTONE_DOTS_BASE64 =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAH0lEQVQoU2NkYGD4D8S4wDwGKgEWiC7ACmEqQPgPGQAAT2wFC9hYk3gAAAAASUVORK5CYII=';

const CATEGORIES = [
  { name: 'Celebrities', emoji: '🌟', free: true, color: Colors.tokens.nairobiLime },
  { name: 'Nairobi Food', emoji: '🍗', free: true, color: Colors.tokens.nairobiLime },
  { name: 'Movies', emoji: '🎬', free: true, color: Colors.tokens.nairobiLime },
  { name: 'Campus Life', emoji: '📚', free: true, color: Colors.tokens.nairobiLime },
  { name: 'Animals', emoji: '🦁', free: true, color: Colors.tokens.nairobiLime },
  { name: 'Sheng Legends', emoji: '🗣️', free: false, color: Colors.tokens.shengViolet },
  { name: 'Nightlife', emoji: '🌙', free: false, color: Colors.tokens.shengViolet },
  { name: 'Situationships', emoji: '💔', free: false, color: Colors.tokens.shengViolet },
];

export default function HomeScreen() {
  const { theme, colors, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <ThemedText type="display" style={styles.logoText}>
              VAIBUU!
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.subtitle, { color: `${colors.text}90` }]}
            >
              Pick a category. Grab your crew.
            </ThemedText>
          </View>

          {/* Quick Play CTA */}
          <ShiftingButton
            title="▶  QUICK PLAY"
            onPress={() => {}}
            backgroundColor={colors.primary}
            textColor="#FFFFFF"
            style={styles.quickPlayBtn}
          />

          {/* Category Grid */}
          <View style={styles.sectionHeader}>
            <ThemedText type="heading" style={styles.sectionTitle}>
              CATEGORIES
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.sectionSubtitle, { color: `${colors.text}70` }]}
            >
              Swipe & tap to play
            </ThemedText>
          </View>

          <View style={styles.categoryGrid}>
            {CATEGORIES.map((cat, idx) => {
              const rotations = [3, -2, 4, -3, 2, -4, 3, -2];
              return (
                <StickerCard
                  key={cat.name}
                  tilt={rotations[idx]}
                  halftone={!cat.free}
                  accentColor={cat.free ? colors.border : cat.color}
                  backgroundColor={cat.free ? cat.color : isDark ? '#1E1B18' : '#F2EFE3'}
                  style={styles.categoryCard}
                >
                  <View style={styles.categoryContent}>
                    <ThemedText style={styles.categoryEmoji}>{cat.emoji}</ThemedText>
                    <ThemedText
                      type="heading"
                      style={[
                        styles.categoryName,
                        { color: cat.free ? '#0F0F0F' : cat.color },
                      ]}
                    >
                      {cat.name.toUpperCase()}
                    </ThemedText>
                    {!cat.free && (
                      <ThemedText
                        type="mono"
                        style={[styles.lockedBadge, { color: cat.color }]}
                      >
                        🔒 LOCKED
                      </ThemedText>
                    )}
                  </View>
                </StickerCard>
              );
            })}
          </View>

          {/* Game modes section */}
          <View style={styles.sectionHeader}>
            <ThemedText type="heading" style={styles.sectionTitle}>
              GAME MODES
            </ThemedText>
          </View>

          <View style={styles.modesRow}>
            {[
              { name: 'Classic', emoji: '🎭' },
              { name: 'Taboo', emoji: '🚫' },
              { name: 'One Word', emoji: '☝️' },
              { name: 'Reverse', emoji: '🔄' },
              { name: 'Sound', emoji: '🔊' },
            ].map((mode) => (
              <View
                key={mode.name}
                style={[
                  styles.modeChip,
                  {
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border,
                  },
                ]}
              >
                <ThemedText style={styles.modeEmoji}>{mode.emoji}</ThemedText>
                <ThemedText
                  type="body"
                  style={[styles.modeName, { color: colors.text }]}
                >
                  {mode.name}
                </ThemedText>
              </View>
            ))}
          </View>

          {/* Theme toggle */}
          <View style={styles.themeToggle}>
            <ShiftingButton
              title={`🌓  ${isDark ? 'LIGHT' : 'DARK'} MODE`}
              onPress={toggleTheme}
              backgroundColor={isDark ? Colors.tokens.bodaYellow : Colors.tokens.ink}
              textColor={isDark ? '#0F0F0F' : '#F2EFE3'}
              style={styles.toggleBtn}
            />
          </View>

          <View style={styles.footerSpacing} />
        </ScrollView>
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
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  header: {
    alignItems: 'center',
    marginVertical: 20,
  },
  logoText: {
    fontSize: 48,
    lineHeight: 52,
    color: Colors.tokens.matatuPink,
    textAlign: 'center',
    textShadowColor: Colors.tokens.ink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  subtitle: {
    fontSize: 15,
    marginTop: 8,
    textAlign: 'center',
  },
  quickPlayBtn: {
    marginVertical: 16,
  },
  sectionHeader: {
    marginTop: 28,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  sectionSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 14,
  },
  categoryCard: {
    width: '47%',
    minHeight: 130,
  },
  categoryContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  categoryEmoji: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 13,
    lineHeight: 16,
    textAlign: 'center',
    letterSpacing: 1,
  },
  lockedBadge: {
    fontSize: 10,
    lineHeight: 14,
    marginTop: 2,
  },
  modesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  modeChip: {
    borderWidth: 3,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#0F0F0F',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 3,
  },
  modeEmoji: {
    fontSize: 18,
  },
  modeName: {
    fontSize: 13,
  },
  themeToggle: {
    marginTop: 8,
    marginBottom: 16,
  },
  toggleBtn: {},
  footerSpacing: {
    height: 40,
  },
});
