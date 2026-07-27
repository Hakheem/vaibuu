import React, { useRef, useState, useCallback, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  Image,
  ImageBackground,
  Pressable,
  Platform,
  Animated,
  TouchableOpacity,
} from 'react-native';
import PagerView from 'react-native-pager-view';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/context/ThemeContext';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import * as NavigationBar from 'expo-navigation-bar';
import { StatusBar } from 'expo-status-bar';
import BackgroundPattern from '@/components/ui/BackgroundPattern';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Halftone dot pattern (base64 8×8 repeating tile)
const HALFTONE_DOTS_BASE64 =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAH0lEQVQoU2NkYGD4D8S4wDwGKgEWiC7ACmEqQPgPGQAAT2wFC9hYk3gAAAAASUVORK5CYII=';

const ONBOARDING_KEY = '@vaibuu_onboarding_complete';

/* ------------------------------------------------------------------ */
/*  Onboarding data                                                    */
/* ------------------------------------------------------------------ */
const pages = [
  {
    id: 'mechanic',
    title: 'FOREHEAD.\nTILT. GUESS.',
    body: 'Stick the phone on your head and let your crew fire off clues. Tilt DOWN the second you get it, tilt UP to skip and keep the chaos moving.',
    boldWords: ['DOWN', 'UP'],
    image: require('@/assets/images/onboarding/mechanic.png'),
    cardColor: Colors.tokens.nairobiLime,
    cardRotation: '-6deg',
    tapeRotations: ['12deg', '-12deg'],
    pattern: 'dots' as const,
  },
  {
    id: 'stash',
    title: 'CHOOSE YOUR\nVIBE',
    body: 'Free packs get the party started right away. Unlock Sheng slang, nightlife drama and after-dark categories whenever you want to turn it up.',
    boldWords: [],
    image: require('@/assets/images/onboarding/stash.png'),
    cardColor: Colors.tokens.nairobiLime,
    premiumCardColor: Colors.tokens.shengViolet,
    cardRotation: '3deg',
    tapeRotations: ['-10deg'],
    pattern: 'grid' as const,
  },
  {
    id: 'hustle',
    title: 'CAPTURE THE\nCHAOS',
    body: 'Pass the phone and play round after round with your crew — every guess, fail and freakout gets saved so you can relive it later.',
    boldWords: [],
    image: require('@/assets/images/onboarding/hustle.png'),
    cardColor: '#FFFFFF',
    foregroundCardColor: Colors.tokens.nairobiLime,
    cardRotation: '-4deg',
    foregroundRotation: '6deg',
    tapeRotations: ['12deg', '-15deg'],
    pattern: 'crosshatch' as const,
  },
];

/* ================================================================== */
/*  Component                                                          */
/* ================================================================== */
export default function OnboardingScreen() {
  const { colors, theme } = useTheme();
  const pagerRef = useRef<PagerView>(null);
  const [activePage, setActivePage] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const isDark = theme === 'dark';

  // Hide navigation bars when onboarding is active
  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setVisibilityAsync('hidden');
      NavigationBar.setBehaviorAsync('overlay-swipe');
    }
  }, []);

  // Animate page changes
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [activePage]);

  const onPageSelected = useCallback(
    (e: { nativeEvent: { position: number } }) => {
      setActivePage(e.nativeEvent.position);
      if (Platform.OS !== 'web') {
        Haptics.selectionAsync();
      }
      // Reset animations for new page
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.8);
      slideAnim.setValue(50);
    },
    [fadeAnim, scaleAnim, slideAnim],
  );

  const handleLetsPlay = useCallback(async () => {
    if (isNavigating) return;
    setIsNavigating(true);

    // Haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }

    // Button press animation
    Animated.sequence([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        friction: 3,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();

    try {
      await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    } catch { }

    // Show navigation bar again before leaving onboarding
    if (Platform.OS === 'android') {
      await NavigationBar.setVisibilityAsync('visible');
    }

    // Navigate to the home screen (tabs)
    router.replace('/tutorial');
  }, [isNavigating, scaleAnim]);

  /* ---------------------------------------------------------------- */
  /*  Render body text with bold words                                 */
  /* ---------------------------------------------------------------- */
  const renderBody = (text: string, boldWords: string[]) => {
    if (boldWords.length === 0) {
      return (
        <ThemedText
          type="body"
          style={[styles.bodyText, { color: colors.text }]}
        >
          {text}
        </ThemedText>
      );
    }

    // Split text around bold words
    const parts: React.ReactNode[] = [];
    let remaining = text;
    let key = 0;

    boldWords.forEach((word) => {
      const idx = remaining.indexOf(word);
      if (idx === -1) return;
      if (idx > 0) {
        parts.push(
          <ThemedText
            key={key++}
            type="body"
            style={[styles.bodyText, { color: colors.text }]}
          >
            {remaining.slice(0, idx)}
          </ThemedText>,
        );
      }
      parts.push(
        <ThemedText
          key={key++}
          type="heading"
          style={[
            styles.bodyText,
            styles.boldWord,
            {
              color: colors.text,
              borderBottomColor: colors.text,
            },
          ]}
        >
          {word}
        </ThemedText>,
      );
      remaining = remaining.slice(idx + word.length);
    });

    if (remaining) {
      parts.push(
        <ThemedText
          key={key++}
          type="body"
          style={[styles.bodyText, { color: colors.text }]}
        >
          {remaining}
        </ThemedText>,
      );
    }

    return (
      <ThemedText type="body" style={[styles.bodyText, { color: colors.text }]}>
        {parts}
      </ThemedText>
    );
  };

  /* ---------------------------------------------------------------- */
  /*  Page 1 — The Mechanic                                            */
  /* ---------------------------------------------------------------- */
  const renderPage1 = () => (
    <Animated.View
      style={[
        styles.page,
        { backgroundColor: colors.background },
        {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: slideAnim }
          ]
        }
      ]}
      key="p1"
    >
      {/* Background Pattern */}
      <BackgroundPattern
        variant="dots"
        opacity={isDark ? 0.04 : 0.07}
        color={isDark ? '#FFFFFF' : '#0F0F0F'}
        isDark={isDark}
      />

      {/* Full-page texture so the screen isn't flat outside the hero card */}
      <ImageBackground
        source={{ uri: HALFTONE_DOTS_BASE64 }}
        resizeMode="repeat"
        style={styles.pageHalftoneBackground}
        imageStyle={{ opacity: isDark ? 0.04 : 0.07 }}
      />
      <ThemedText
        style={[styles.decorativeIcon, styles.decorativeTopRight, { color: colors.text, opacity: 0.08 }]}
      >
        🎤
      </ThemedText>
      <ThemedText
        style={[styles.decorativeIcon, styles.decorativeBottomLeft, { color: colors.text, opacity: 0.08 }]}
      >
        ⏱️
      </ThemedText>

      {/* Top half: Hero graphic */}
      <View style={styles.heroSection}>
        {/* Halftone background overlay */}
        <ImageBackground
          source={{ uri: HALFTONE_DOTS_BASE64 }}
          resizeMode="repeat"
          style={styles.halftoneOverlay}
          imageStyle={{ opacity: isDark ? 0.06 : 0.12 }}
        />

        {/* Zine Card */}
        <View
          style={[
            styles.zineCard,
            {
              backgroundColor: pages[0].cardColor,
              borderColor: colors.border,
              shadowColor: colors.border,
              transform: [{ rotate: pages[0].cardRotation }],
            },
          ]}
        >
          {/* Halftone overlay on card */}
          <ImageBackground
            source={{ uri: HALFTONE_DOTS_BASE64 }}
            resizeMode="repeat"
            style={StyleSheet.absoluteFill}
            imageStyle={{ opacity: 0.15 }}
          />

          {/* Illustration */}
          <Image
            source={pages[0].image}
            style={styles.heroImage}
            resizeMode="contain"
          />

          {/* Corner tape aesthetics */}
          <View
            style={[
              styles.tape,
              styles.tapeTopLeft,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                transform: [{ rotate: pages[0].tapeRotations[0] }],
              },
            ]}
          />
          <View
            style={[
              styles.tape,
              styles.tapeBottomRight,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                transform: [{ rotate: pages[0].tapeRotations[1] }],
              },
            ]}
          />
        </View>
      </View>

      {/* Bottom half: Text and indicators */}
      <View style={[styles.textSection, { backgroundColor: colors.background }]}>
        <ThemedText
          type="display"
          style={[
            styles.pageTitle,
            {
              color: colors.text,
              textShadowColor: isDark
                ? 'rgba(242, 239, 227, 0.15)'
                : 'rgba(15, 15, 15, 0.2)',
            },
          ]}
        >
          {pages[0].title}
        </ThemedText>

        {renderBody(pages[0].body, pages[0].boldWords)}
      </View>

      <View style={styles.indicatorsSection}>{renderIndicators()}</View>
    </Animated.View>
  );

  /* ---------------------------------------------------------------- */
  /*  Page 2 — The Stash                                               */
  /* ---------------------------------------------------------------- */
  const renderPage2 = () => (
    <Animated.View
      style={[
        styles.page,
        { backgroundColor: colors.background },
        {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: slideAnim }
          ]
        }
      ]}
      key="p2"
    >
      {/* Background Pattern */}
      <BackgroundPattern
        variant="grid"
        opacity={isDark ? 0.04 : 0.07}
        color={isDark ? '#FFFFFF' : '#0F0F0F'}
        isDark={isDark}
      />

      {/* Full-page texture so the screen isn't flat outside the hero cards */}
      <ImageBackground
        source={{ uri: HALFTONE_DOTS_BASE64 }}
        resizeMode="repeat"
        style={styles.pageHalftoneBackground}
        imageStyle={{ opacity: isDark ? 0.04 : 0.07 }}
      />
      <ThemedText
        style={[styles.decorativeIcon, styles.decorativeTopRight, { color: colors.text, opacity: 0.08 }]}
      >
        🔥
      </ThemedText>
      <ThemedText
        style={[styles.decorativeIcon, styles.decorativeBottomLeft, { color: colors.text, opacity: 0.08 }]}
      >
        ✨
      </ThemedText>

      {/* Top half: Floating sticker collage */}
      <View style={styles.heroSection}>
        {/* Premium card (behind, violet) */}
        <View
          style={[
            styles.premiumCard,
            {
              backgroundColor: pages[1].premiumCardColor,
              borderColor: colors.border,
              shadowColor: colors.border,
            },
          ]}
        >
          {/* Halftone on premium card */}
          <ImageBackground
            source={{ uri: HALFTONE_DOTS_BASE64 }}
            resizeMode="repeat"
            style={StyleSheet.absoluteFill}
            imageStyle={{ opacity: 0.15 }}
          />

          <ThemedText
            type="heading"
            style={styles.premiumCardTitle}
          >
            {'Sheng\nLegends\n2024'}
          </ThemedText>

          {/* Lock icon */}
          <View style={styles.lockIconContainer}>
            <ThemedText
              type="display"
              style={styles.lockIcon}
            >
              🔒
            </ThemedText>
          </View>
        </View>

        {/* Free card (overlapping, lime) */}
        <View
          style={[
            styles.freeCard,
            {
              backgroundColor: pages[1].cardColor,
              borderColor: colors.border,
              shadowColor: colors.border,
            },
          ]}
        >
          {/* Halftone on free card */}
          <ImageBackground
            source={{ uri: HALFTONE_DOTS_BASE64 }}
            resizeMode="repeat"
            style={StyleSheet.absoluteFill}
            imageStyle={{ opacity: 0.15 }}
          />

          <ThemedText
            type="heading"
            style={styles.freeCardTitle}
          >
            {'Nairobi\nStreet\nFood'}
          </ThemedText>

          {/* Inner image card */}
          <View
            style={[
              styles.innerImageCard,
              {
                borderColor: colors.border,
                backgroundColor: colors.surface,
              },
            ]}
          >
            <Image
              source={pages[1].image}
              style={styles.stashImage}
              resizeMode="cover"
            />
          </View>

          {/* FREE tag */}
          <View
            style={[
              styles.freeTag,
              {
                backgroundColor: colors.primary,
                borderColor: colors.border,
              },
            ]}
          >
            <ThemedText
              type="heading"
              style={styles.freeTagText}
            >
              FREE!
            </ThemedText>
          </View>
        </View>
      </View>

      {/* Bottom: Text */}
      <View style={[styles.textSection, { backgroundColor: colors.background }]}>
        <ThemedText
          type="display"
          style={[
            styles.pageTitle,
            {
              color: colors.text,
              textShadowColor: Colors.tokens.nairobiLime,
              textShadowOffset: { width: 2, height: 2 },
              textShadowRadius: 0,
            },
          ]}
        >
          {pages[1].title}
        </ThemedText>

        {renderBody(pages[1].body, pages[1].boldWords)}
      </View>

      <View style={styles.indicatorsSection}>{renderIndicators()}</View>
    </Animated.View>
  );

  /* ---------------------------------------------------------------- */
  /*  Page 3 — The Hustle                                              */
  /* ---------------------------------------------------------------- */
  const renderPage3 = () => (
    <Animated.View
      style={[
        styles.page,
        { backgroundColor: colors.background },
        {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: slideAnim }
          ]
        }
      ]}
      key="p3"
    >
      {/* Background Pattern */}
      <BackgroundPattern
        variant="crosshatch"
        opacity={isDark ? 0.04 : 0.07}
        color={isDark ? '#FFFFFF' : '#0F0F0F'}
        isDark={isDark}
      />

      {/* Top: Hero graphic */}
      <View style={[styles.heroSection, { paddingBottom: 0 }]}>
        {/* Background decorative icons */}
        <ThemedText
          style={[
            styles.decorativeIcon,
            styles.decorativeTopLeft,
            { color: colors.text, opacity: 0.08 },
          ]}
        >
          🚌
        </ThemedText>
        <ThemedText
          style={[
            styles.decorativeIcon,
            styles.decorativeBottomRight,
            { color: colors.text, opacity: 0.08 },
          ]}
        >
          🔊
        </ThemedText>

        {/* Layered cards */}
        <View style={styles.hustleCardContainer}>
          {/* Background card (halftone white) */}
          <View
            style={[
              styles.hustleBackCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                shadowColor: colors.border,
              },
            ]}
          >
            <ImageBackground
              source={{ uri: HALFTONE_DOTS_BASE64 }}
              resizeMode="repeat"
              style={StyleSheet.absoluteFill}
              imageStyle={{ opacity: isDark ? 0.06 : 0.12 }}
            />
          </View>

          {/* Foreground card (lime) */}
          <View
            style={[
              styles.hustleFrontCard,
              {
                backgroundColor: pages[2].foregroundCardColor,
                borderColor: colors.border,
                shadowColor: colors.border,
              },
            ]}
          >
            <Image
              source={pages[2].image}
              style={styles.hustleImage}
              resizeMode="contain"
            />
          </View>

          {/* HUSTLE sticker */}
          <View
            style={[
              styles.hustleSticker,
              {
                backgroundColor: colors.primary,
                borderColor: colors.border,
              },
            ]}
          >
            <ThemedText type="display" style={styles.hustleStickerText}>
              SAVE IT
            </ThemedText>
          </View>

          {/* Star doodle sticker */}
          <View
            style={[
              styles.starSticker,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <ThemedText style={styles.starEmoji}>⭐</ThemedText>
          </View>
        </View>
      </View>

      {/* Text content */}
      <View style={[styles.textSection, styles.hustleTextSection, { backgroundColor: colors.background }]}>
        <View style={styles.titleWithUnderline}>
          <ThemedText
            type="display"
            style={[styles.pageTitle, { color: colors.text, marginBottom: 8 }]}
          >
            {pages[2].title}
          </ThemedText>
          {/* Hand-drawn underline effect */}
          <View
            style={[
              styles.handDrawnUnderline,
              { backgroundColor: colors.primary },
            ]}
          />
        </View>

        {renderBody(pages[2].body, pages[2].boldWords)}
      </View>

      {/* CTA Button at the bottom */}
      <View
        style={[
          styles.ctaContainer,
          { backgroundColor: colors.background },
        ]}
      >
        {/* Page indicators above button */}
        {renderIndicators()}

        {/* LET'S PLAY Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleLetsPlay}
          disabled={isNavigating}
          style={[
            styles.ctaButton,
            {
              backgroundColor: isNavigating
                ? `${colors.primary}80`
                : colors.primary,
              borderColor: colors.border,
              shadowColor: colors.border,
            },
          ]}
        >
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <ThemedText type="display" style={styles.ctaText}>
              {isNavigating ? '🚀 GOING...' : "LET'S PLAY"}
            </ThemedText>
          </Animated.View>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  /* ---------------------------------------------------------------- */
  /*  Page indicators (torn-paper style)                               */
  /* ---------------------------------------------------------------- */
  const renderIndicators = () => (
    <View style={styles.indicatorContainer}>
      {pages.map((_, idx) => {
        const isActive = idx === activePage;
        // Slight random rotations for zine feel
        const rotations = ['-2deg', '3deg', '-1deg'];
        return (
          <Pressable
            key={idx}
            onPress={() => pagerRef.current?.setPage(idx)}
            style={[
              styles.indicator,
              {
                backgroundColor: isActive ? colors.primary : colors.muted,
                borderColor: isActive ? colors.border : 'transparent',
                borderWidth: isActive ? 2 : 0,
                width: isActive ? 36 : 28,
                height: isActive ? 14 : 11,
                transform: [{ rotate: rotations[idx] }],
                shadowColor: isActive ? colors.border : 'transparent',
                shadowOffset: isActive
                  ? { width: 1, height: 1 }
                  : { width: 0, height: 0 },
                shadowOpacity: isActive ? 1 : 0,
                shadowRadius: 0,
              },
            ]}
          />
        );
      })}
    </View>
  );

  /* ---------------------------------------------------------------- */
  /*  Main render                                                      */
  /* ---------------------------------------------------------------- */
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar translucent backgroundColor="transparent" style={isDark ? 'light' : 'dark'} />
      <PagerView
        ref={pagerRef}
        style={styles.pager}
        initialPage={0}
        onPageSelected={onPageSelected}
        overdrag={true}
      >
        <View key="1" style={styles.pageWrapper}>
          {renderPage1()}
        </View>

        <View key="2" style={styles.pageWrapper}>
          {renderPage2()}
        </View>

        <View key="3" style={styles.pageWrapper}>
          {renderPage3()}
        </View>
      </PagerView>
    </View>
  );
}

/* ==================================================================== */
/*  Styles                                                               */
/* ==================================================================== */
const CARD_SIZE = Math.min(SCREEN_WIDTH * 0.72, 280);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pager: {
    flex: 1,
  },
  pageWrapper: {
    flex: 1,
  },
  page: {
    flex: 1,
    justifyContent: 'space-between',
  },

  /* ---- Hero section (top ~60%) ---- */
  heroSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    position: 'relative',
    overflow: 'visible',
  },
  halftoneOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  pageHalftoneBackground: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },

  /* ---- Page 1 Zine Card ---- */
  zineCard: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderWidth: 4,
    borderRadius: 4,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  heroImage: {
    width: CARD_SIZE - 32,
    height: CARD_SIZE - 32,
    zIndex: 1,
  },
  tape: {
    position: 'absolute',
    width: 48,
    height: 24,
    borderWidth: 3,
    opacity: 0.8,
    zIndex: 2,
  },
  tapeTopLeft: {
    top: -12,
    left: -12,
  },
  tapeBottomRight: {
    bottom: -14,
    right: -8,
  },

  /* ---- Page 2 Stash Cards ---- */
  premiumCard: {
    position: 'absolute',
    width: 160,
    height: 220,
    borderWidth: 4,
    borderRadius: 4,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
    transform: [{ rotate: '-6deg' }, { translateX: 48 }, { translateY: -32 }],
    padding: 16,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  premiumCardTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: 1,
    textTransform: 'uppercase',
    zIndex: 1,
  },
  lockIconContainer: {
    alignSelf: 'flex-end',
    zIndex: 1,
  },
  lockIcon: {
    fontSize: 42,
    lineHeight: 48,
  },
  freeCard: {
    position: 'absolute',
    width: 160,
    height: 220,
    borderWidth: 4,
    borderRadius: 4,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
    transform: [{ rotate: '3deg' }, { translateX: -32 }, { translateY: 16 }],
    padding: 16,
    justifyContent: 'space-between',
    overflow: 'visible',
    zIndex: 10,
  },
  freeCardTitle: {
    color: '#0F0F0F',
    fontSize: 18,
    lineHeight: 22,
    letterSpacing: 1,
    textTransform: 'uppercase',
    zIndex: 1,
  },
  innerImageCard: {
    width: '100%',
    height: 96,
    borderWidth: 2,
    borderRadius: 4,
    overflow: 'hidden',
    transform: [{ rotate: '-2deg' }],
    zIndex: 1,
  },
  stashImage: {
    width: '100%',
    height: '100%',
  },
  freeTag: {
    position: 'absolute',
    top: -12,
    left: -12,
    borderWidth: 2,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    transform: [{ rotate: '-10deg' }],
    shadowColor: '#0F0F0F',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
    zIndex: 20,
  },
  freeTagText: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 14,
  },

  /* ---- Page 3 Hustle Cards ---- */
  hustleCardContainer: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    position: 'relative',
  },
  hustleBackCard: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 4,
    borderRadius: 4,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 4,
    transform: [{ rotate: '-4deg' }],
    overflow: 'hidden',
  },
  hustleFrontCard: {
    position: 'absolute',
    top: 16,
    left: 16,
    right: 16,
    bottom: 16,
    borderWidth: 4,
    borderRadius: 4,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
    transform: [{ rotate: '6deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  hustleImage: {
    width: '80%',
    height: '80%',
  },
  hustleSticker: {
    position: 'absolute',
    top: -16,
    right: -8,
    borderWidth: 4,
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 4,
    transform: [{ rotate: '12deg' }],
    zIndex: 20,
    elevation: 8,
  },
  hustleStickerText: {
    color: '#FFFFFF',
    fontSize: 14,
    lineHeight: 18,
  },
  starSticker: {
    position: 'absolute',
    bottom: -8,
    left: -16,
    width: 36,
    height: 36,
    borderWidth: 3,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-15deg' }],
    zIndex: 20,
    elevation: 8,
  },
  starEmoji: {
    fontSize: 18,
  },
  decorativeIcon: {
    position: 'absolute',
    fontSize: 80,
  },
  decorativeTopLeft: {
    top: 20,
    left: -20,
    transform: [{ rotate: '45deg' }],
  },
  decorativeBottomRight: {
    bottom: 60,
    right: -30,
    transform: [{ rotate: '-30deg' }],
  },
  decorativeTopRight: {
    top: 30,
    right: -24,
    transform: [{ rotate: '-20deg' }],
  },
  decorativeBottomLeft: {
    bottom: 100,
    left: -24,
    transform: [{ rotate: '18deg' }],
  },

  /* ---- Text section (bottom ~40%) ---- */
  textSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
    alignItems: 'center',
  },
  hustleTextSection: {
    paddingBottom: 0,
    flex: 0,
  },
  pageTitle: {
    fontSize: 32,
    lineHeight: 38,
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: 2,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
    textTransform: 'uppercase',
  },
  titleWithUnderline: {
    alignItems: 'center',
    marginBottom: 4,
  },
  handDrawnUnderline: {
    width: '80%',
    height: 3,
    borderRadius: 2,
    marginTop: -8,
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 17,
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 280,
  },
  boldWord: {
    fontWeight: '700',
    textDecorationLine: 'underline',
  },

  /* ---- Indicators ---- */
  indicatorContainer: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
  },
  indicator: {
    borderRadius: 2,
  },
  indicatorsSection: {
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: Platform.OS === 'ios' ? 44 : 32,
  },

  /* ---- CTA (Page 3 only) ---- */
  ctaContainer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === 'ios' ? 44 : 32,
    paddingTop: 8,
  },
  ctaButton: {
    width: '100%',
    height: 60,
    borderWidth: 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 8,
    paddingHorizontal: 20,
  },
  ctaText: {
    color: '#FFFFFF',
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: 4,
    fontWeight: 'bold',
  },
});

