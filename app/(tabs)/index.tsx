import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { CATEGORIES as DATA_CATEGORIES } from '@/data/words';
import { Href, router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Text,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import BackgroundPattern from '@/components/ui/BackgroundPattern';

const { width } = Dimensions.get('window');

const ALL_CATEGORIES = [
  ...DATA_CATEGORIES.tier1.map(c => ({ ...c, emoji: c.icon, free: true, cost: 0 })),
  ...DATA_CATEGORIES.tier2.map(c => ({ ...c, emoji: c.icon, free: false, cost: 30 })),
  ...DATA_CATEGORIES.tier3.map(c => ({ ...c, emoji: c.icon, free: false, cost: 50 })),
];

const GAME_MODES = [
  { id: 'classic', name: 'Classic', emoji: '🎭', desc: 'Act it out' },
  { id: 'taboo', name: 'Taboo', emoji: '🚫', desc: 'No banned words' },
  { id: 'oneword', name: 'One Word', emoji: '☝️', desc: 'Single clue' },
  { id: 'reverse', name: 'Reverse', emoji: '🔄', desc: 'Everyone acts' },
  { id: 'soundonly', name: 'Sound Only', emoji: '🔊', desc: 'No words' },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
  },
  header: {
    alignItems: 'center',
    marginVertical: 20,
  },
  logoText: {
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: 4,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
  },
  quickPlayBtn: {
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 3,
    alignItems: 'center',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
    marginVertical: 16,
  },
  quickPlayText: {
    color: '#FFFFFF',
    fontSize: 20,
    letterSpacing: 2,
  },
  section: {
    marginTop: 24,
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 12,
  },
  modesScroll: {
    flexDirection: 'row',
    marginHorizontal: -4,
  },
  modeCard: {
    width: 120,
    padding: 12,
    borderRadius: 8,
    borderWidth: 3,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 130,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 4,
  },
  modeEmojiContainer: {
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  modeEmojiText: {
    fontSize: 32,
  },
  modeName: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  modeDesc: {
    fontSize: 11,
    textAlign: 'center',
    marginTop: 2,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  categoryCard: {
    width: '47%',
    minHeight: 130,
    padding: 12,
    borderRadius: 8,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 4,
  },
  categoryContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  categoryEmojiContainer: {
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  categoryEmojiText: {
    fontSize: 40,
  },
  categoryName: {
    fontSize: 14,
    textAlign: 'center',
  },
  lockBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginTop: 6,
  },
  lockIcon: {
    fontSize: 10,
  },
  lockText: {
    fontSize: 10,
    fontWeight: '700',
  },
  footerSpacing: {
    height: 6,
  },
  partyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderRadius: 12,
    borderWidth: 3,
    marginTop: 16,
    marginBottom: 4,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 5,
  },
  partyBannerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  partyBannerEmoji: {
    fontSize: 32,
  },
  partyBannerTitle: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  partyBannerSub: {
    fontSize: 12,
    marginTop: 1,
  },
  partyBannerArrow: {
    fontSize: 22,
    fontWeight: '700',
  },
  coinBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 2,
  },
  addCoinsBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    width: '100%',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    padding: 24,
    paddingBottom: 40,
    alignItems: 'center',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },
  closeModalIcon: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  modalEmoji: {
    fontSize: 50,
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 1,
  },
  modalDescription: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  subsContainer: {
    width: '100%',
    gap: 12,
  },
  subButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 3,
  },
  subButtonLeft: {
    flexDirection: 'column',
  },
  subTier: {
    fontSize: 18,
    fontWeight: '800',
  },
  subFree: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  subPrice: {
    fontSize: 16,
    fontWeight: '700',
  },

});

export default function HomeScreen() {
  const { theme, colors } = useTheme();
  const isDark = theme === 'dark';
  const [selectedMode, setSelectedMode] = useState<string>('classic');
  const [unlockedCategoryIds, setUnlockedCategoryIds] = useState<string[]>([]);
  const [selectedCategoryToUnlock, setSelectedCategoryToUnlock] = useState<any>(null);
  const [showUnlockModal, setShowUnlockModal] = useState(false);


  const handleQuickPlay = () => {
    // Starts Classic mode with Celebrities category
    router.push(`/gameplay?category=celebrities&mode=classic`);
  };

  const handleCategoryPress = (category: any) => {
    const isUnlocked = category.free || unlockedCategoryIds.includes(category.id);
    if (isUnlocked) {
      router.push(`/gameplay?category=${category.id}&mode=${selectedMode}`);
    } else {
      setSelectedCategoryToUnlock(category);
      setShowUnlockModal(true);
    }
  };

  const getRandomRotation = () => {
    return `${(Math.random() * 6 - 3).toFixed(1)}deg`;
  };

  return (
    <ThemedView style={styles.container}>
      <LinearGradient
        colors={isDark ? ['#1E1B18', '#0B0A09'] : ['#F9F7F1', '#E5E0CD']}
        style={StyleSheet.absoluteFillObject}
      />
      <BackgroundPattern
        variant="dots"
        opacity={isDark ? 0.04 : 0.07}
        color={isDark ? '#FFFFFF' : '#0F0F0F'}
        isDark={isDark}
      />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <ThemedText
              type="display"
              style={[styles.logoText, { color: Colors.tokens.matatuPink }]}
            >
              VAIBUU
            </ThemedText>
            <ThemedText
              type="body"
              style={[styles.subtitle, { color: colors.textMuted }]}
            >
              Tilt. Guess. Win.
            </ThemedText>
          </View>

          {/* Quick Play Button */}
          {/* Hiding Quick Play button for now as requested by user
          <TouchableOpacity
            style={[
              styles.quickPlayBtn,
              {
                backgroundColor: colors.primary,
                borderColor: colors.border,
                shadowColor: colors.border,
              }
            ]}
            onPress={handleQuickPlay}
          >
            <ThemedText type="display" style={styles.quickPlayText}>
              ▶ QUICK PLAY
            </ThemedText>
          </TouchableOpacity>
          */}

          {/* Game Modes */}
          <View style={styles.section}>
            <ThemedText type="heading" style={[styles.sectionTitle, { color: colors.text }]}>
              GAME MODES
            </ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.modesScroll}>
              {GAME_MODES.map((mode) => (
                <TouchableOpacity
                  key={mode.id}
                  style={[
                    styles.modeCard,
                    {
                      backgroundColor: selectedMode === mode.id ? colors.primary : colors.cardBackground,
                      borderColor: selectedMode === mode.id ? colors.primary : colors.border,
                      transform: [{ rotate: getRandomRotation() }],
                    }
                  ]}
                  onPress={() => setSelectedMode(mode.id)}
                >
                  <View style={styles.modeEmojiContainer}>
                    <Text style={styles.modeEmojiText}>{mode.emoji}</Text>
                  </View>
                  <ThemedText
                    type="body"
                    style={[
                      styles.modeName,
                      { color: selectedMode === mode.id ? '#FFFFFF' : colors.text }
                    ]}
                  >
                    {mode.name}
                  </ThemedText>
                  <ThemedText
                    type="body"
                    style={[
                      styles.modeDesc,
                      { color: selectedMode === mode.id ? 'rgba(255,255,255,0.7)' : colors.textMuted }
                    ]}
                  >
                    {mode.desc}
                  </ThemedText>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Party Mode Banner */}
          <TouchableOpacity
            style={[
              styles.partyBanner,
              {
                backgroundColor: Colors.tokens.matatuPink,
                borderColor: colors.border,
                shadowColor: colors.border,
              }
            ]}
            onPress={() => router.push(`/room?category=${ALL_CATEGORIES.find(c => c.free)?.id || 'celebrities'}&mode=${selectedMode}` as any)}
          >
            <View style={styles.partyBannerLeft}>
              <Text style={styles.partyBannerEmoji}>🎉</Text>
              <View>
                <ThemedText type="body" style={[styles.partyBannerTitle, { color: '#FFFFFF' }]}>
                  PARTY MODE
                </ThemedText>
                <ThemedText type="body" style={[styles.partyBannerSub, { color: 'rgba(255,255,255,0.8)' }]}>
                  Play with friends on one phone!
                </ThemedText>
              </View>
            </View>
            <Text style={[styles.partyBannerArrow, { color: '#FFFFFF' }]}>›</Text>
          </TouchableOpacity>

          {/* Categories */}
          <View style={styles.section}>
            <View style={styles.categoryGrid}>
              {ALL_CATEGORIES.map((cat) => {
                const isUnlocked = cat.free || unlockedCategoryIds.includes(cat.id);
                return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryCard,
                    {
                      backgroundColor: colors.cardBackground,
                      borderColor: colors.border,
                      transform: [{ rotate: getRandomRotation() }],
                    }
                  ]}
                  onPress={() => handleCategoryPress(cat)}
                >
                  <View style={[styles.categoryContent, !isUnlocked && { opacity: 0.5 }]}>
                    <View style={styles.categoryEmojiContainer}>
                      <Text style={styles.categoryEmojiText}>{cat.emoji}</Text>
                    </View>
                    <ThemedText
                      type="body"
                      style={[
                        styles.categoryName,
                        {
                          color: colors.text,
                          fontWeight: '700',
                        }
                      ]}
                    >
                      {cat.name}
                    </ThemedText>
                    {!isUnlocked && (
                       <View style={[styles.lockBadge, { backgroundColor: colors.border }]}>
                         <Text style={styles.lockIcon}>🔒</Text>
                       </View>
                    )}
                  </View>
                </TouchableOpacity>
              )})}
            </View>
          </View>

          <View style={styles.footerSpacing} />
        </ScrollView>
      </SafeAreaView>
      <Modal visible={showUnlockModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <TouchableOpacity 
              style={[styles.closeModalIcon, { backgroundColor: colors.muted }]} 
              onPress={() => setShowUnlockModal(false)}
            >
              <ThemedText style={{ color: colors.text, fontSize: 16, fontWeight: 'bold' }}>✕</ThemedText>
            </TouchableOpacity>

            <Text style={styles.modalEmoji}>👑</Text>
            <ThemedText type="heading" style={[styles.modalTitle, { color: Colors.tokens.shengViolet }]}>Vaibuu Premium</ThemedText>
            {selectedCategoryToUnlock && (
              <ThemedText type="body" style={[styles.modalDescription, { color: colors.text }]}>
                Get full access to <ThemedText type="body" style={{ fontWeight: 'bold' }}>{selectedCategoryToUnlock?.name}</ThemedText> and all other premium packs!
              </ThemedText>
            )}
            
            <View style={styles.subsContainer}>
              {/* Weekly */}
              <TouchableOpacity
                style={[styles.subButton, { borderColor: colors.border, backgroundColor: colors.background }]}
                onPress={() => {
                  if (selectedCategoryToUnlock) {
                    setUnlockedCategoryIds(prev => [...prev, selectedCategoryToUnlock.id]);
                    setShowUnlockModal(false);
                    router.push(`/gameplay?category=${selectedCategoryToUnlock.id}&mode=${selectedMode}`);
                  }
                }}
              >
                <View style={styles.subButtonLeft}>
                  <ThemedText type="body" style={[styles.subTier, { color: colors.text }]}>Weekly</ThemedText>
                  <ThemedText type="body" style={[styles.subFree, { color: Colors.tokens.nairobiLime }]}>3 Days Free Trial</ThemedText>
                </View>
                <ThemedText type="body" style={[styles.subPrice, { color: colors.textMuted }]}>$1.99 / wk</ThemedText>
              </TouchableOpacity>

              {/* Monthly (Highlighted) */}
              <TouchableOpacity
                style={[styles.subButton, { borderColor: Colors.tokens.shengViolet, backgroundColor: Colors.tokens.shengViolet + '20' }]}
                onPress={() => {
                  if (selectedCategoryToUnlock) {
                    setUnlockedCategoryIds(prev => [...prev, selectedCategoryToUnlock.id]);
                    setShowUnlockModal(false);
                    router.push(`/gameplay?category=${selectedCategoryToUnlock.id}&mode=${selectedMode}`);
                  }
                }}
              >
                <View style={styles.subButtonLeft}>
                  <ThemedText type="body" style={[styles.subTier, { color: Colors.tokens.shengViolet }]}>Monthly</ThemedText>
                  <ThemedText type="body" style={[styles.subFree, { color: Colors.tokens.nairobiLime }]}>3 Days Free Trial</ThemedText>
                </View>
                <ThemedText type="body" style={[styles.subPrice, { color: Colors.tokens.shengViolet }]}>$5.99 / mo</ThemedText>
              </TouchableOpacity>

              {/* Yearly */}
              <TouchableOpacity
                style={[styles.subButton, { borderColor: colors.border, backgroundColor: colors.background }]}
                onPress={() => {
                  if (selectedCategoryToUnlock) {
                    setUnlockedCategoryIds(prev => [...prev, selectedCategoryToUnlock.id]);
                    setShowUnlockModal(false);
                    router.push(`/gameplay?category=${selectedCategoryToUnlock.id}&mode=${selectedMode}`);
                  }
                }}
              >
                <View style={styles.subButtonLeft}>
                  <ThemedText type="body" style={[styles.subTier, { color: colors.text }]}>Yearly</ThemedText>
                  <ThemedText type="body" style={[styles.subFree, { color: Colors.tokens.nairobiLime }]}>3 Days Free Trial</ThemedText>
                </View>
                <ThemedText type="body" style={[styles.subPrice, { color: colors.textMuted }]}>$29.99 / yr</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}
