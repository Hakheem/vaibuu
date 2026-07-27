import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CATEGORIES, WORDS } from '@/data/words';

const EXPLORE_CATEGORIES = [
  { name: 'Trending Now', emoji: '🔥', color: Colors.tokens.signalRed },
  { name: 'Community Picks', emoji: '👥', color: Colors.tokens.shengViolet },
  { name: 'New Arrivals', emoji: '✨', color: Colors.tokens.nairobiLime },
  { name: 'Most Played', emoji: '🏆', color: Colors.tokens.bodaYellow },
];

export default function ExploreScreen() {
  const { colors, theme } = useTheme();
  const isDark = theme === 'dark';

  const featuredPacks = useMemo(() => {
    const free = CATEGORIES.tier1;
    const paid = [...CATEGORIES.tier2, ...CATEGORIES.tier3];
    const randomFree = free[Math.floor(Math.random() * free.length)];
    const randomPaid = paid[Math.floor(Math.random() * paid.length)];
    
    const getWordCount = (categoryId: string) => WORDS.filter(w => w.category === categoryId).length;

    return [
      { ...randomFree, isPremium: false, count: getWordCount(randomFree.id) },
      { ...randomPaid, isPremium: true, count: getWordCount(randomPaid.id) },
    ];
  }, []);

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.header}>
            <ThemedText type="display" style={[styles.title, { color: colors.text }]}>
              Explore
            </ThemedText>
            <ThemedText type="body" style={[styles.subtitle, { color: colors.textMuted }]}>
              Discover new categories and packs
            </ThemedText>
          </View>

          {/* Explore Categories */}
          <View style={styles.section}>
            {EXPLORE_CATEGORIES.map((cat, idx) => (
              <TouchableOpacity
                key={idx}
                style={[
                  styles.exploreCard,
                  {
                    backgroundColor: colors.cardBackground,
                    borderColor: colors.border,
                    transform: [{ rotate: `${(Math.random() * 6 - 3).toFixed(1)}deg` }],
                  }
                ]}
              >
                <View style={[styles.exploreIconContainer, { backgroundColor: cat.color + '20' }]}>
                  <ThemedText style={styles.exploreEmoji}>{cat.emoji}</ThemedText>
                </View>
                <View style={styles.exploreContent}>
                  <ThemedText type="heading" style={[styles.exploreName, { color: colors.text }]}>
                    {cat.name}
                  </ThemedText>
                  <ThemedText type="body" style={[styles.exploreDesc, { color: colors.textMuted }]}>
                    New words added this week
                  </ThemedText>
                </View>
                <ThemedText style={styles.exploreArrow}>→</ThemedText>
              </TouchableOpacity>
            ))}
          </View>

          {/* Featured Word Packs */}
          <View style={styles.section}>
            <ThemedText type="heading" style={[styles.sectionTitle, { color: colors.text }]}>
              🔥 Featured Packs
            </ThemedText>
            <View style={styles.packGrid}>
              <TouchableOpacity
                style={[
                  styles.packCard,
                  {
                    backgroundColor: Colors.tokens.nairobiLime,
                    borderColor: colors.border,
                    transform: [{ rotate: '-2deg' }],
                  }
                ]}
              >
                <ThemedText style={styles.packEmoji}>{featuredPacks[0].icon}</ThemedText>
                <ThemedText type="body" style={[styles.packName, { color: Colors.tokens.ink }]}>
                  {featuredPacks[0].name}
                </ThemedText>
                <ThemedText type="mono" style={[styles.packCount, { color: Colors.tokens.ink + '80' }]}>
                  {featuredPacks[0].count} words
                </ThemedText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.packCard,
                  {
                    backgroundColor: Colors.tokens.shengViolet,
                    borderColor: colors.border,
                    transform: [{ rotate: '3deg' }],
                  }
                ]}
              >
                <ThemedText style={styles.packEmoji}>{featuredPacks[1].icon}</ThemedText>
                <ThemedText type="body" style={[styles.packName, { color: '#FFFFFF' }]}>
                  {featuredPacks[1].name}
                </ThemedText>
                <ThemedText type="mono" style={[styles.packCount, { color: 'rgba(255,255,255,0.7)' }]}>
                  {featuredPacks[1].count} words 🔒
                </ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
              <ThemedText type="display" style={[styles.statNumber, { color: colors.primary }]}>
                150+
              </ThemedText>
              <ThemedText type="body" style={[styles.statLabel, { color: colors.textMuted }]}>
                Words Available
              </ThemedText>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
              <ThemedText type="display" style={[styles.statNumber, { color: Colors.tokens.nairobiLime }]}>
                12
              </ThemedText>
              <ThemedText type="body" style={[styles.statLabel, { color: colors.textMuted }]}>
                Categories
              </ThemedText>
            </View>
            <View style={[styles.statCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
              <ThemedText type="display" style={[styles.statNumber, { color: Colors.tokens.bodaYellow }]}>
                5
              </ThemedText>
              <ThemedText type="body" style={[styles.statLabel, { color: colors.textMuted }]}>
                Game Modes
              </ThemedText>
            </View>
          </View>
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
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  header: {
    marginVertical: 20,
  },
  title: {
    fontSize: 40,
    lineHeight: 44,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  exploreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 3,
    marginBottom: 12,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 4,
  },
  exploreIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  exploreEmoji: {
    fontSize: 24,
  },
  exploreContent: {
    flex: 1,
  },
  exploreName: {
    fontSize: 16,
    fontWeight: '600',
  },
  exploreDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  exploreArrow: {
    fontSize: 20,
    opacity: 0.5,
  },
  packGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  packCard: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 3,
    alignItems: 'center',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 4,
  },
  packEmoji: {
    fontSize: 32,
    marginBottom: 8,
  },
  packName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  packCount: {
    fontSize: 12,
    marginTop: 4,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    elevation: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 4,
  },
});

