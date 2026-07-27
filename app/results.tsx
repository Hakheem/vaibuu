import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import * as ScreenOrientation from 'expo-screen-orientation';

const PLAYER_COLORS = [
  Colors.tokens.matatuPink,
  Colors.tokens.shengViolet,
  Colors.tokens.nairobiLime,
  Colors.tokens.bodaYellow,
  Colors.tokens.signalRed,
  '#3B82F6',
  '#10B981',
  '#F97316',
];

const MEDALS = ['🥇', '🥈', '🥉'];

export default function ResultsScreen() {
  const { colors, theme } = useTheme();
  const isDark = theme === 'dark';
  const { players: playersParam, scores: scoresParam } = useLocalSearchParams<{
    players?: string;
    scores?: string;
  }>();

  const players: string[] = playersParam ? JSON.parse(decodeURIComponent(playersParam)) : [];
  const scores: number[] = scoresParam ? JSON.parse(decodeURIComponent(scoresParam)) : [];

  const ranked = players
    .map((name, i) => ({ name, score: scores[i] || 0, originalIndex: i }))
    .sort((a, b) => b.score - a.score);

  const winner = ranked[0];

  const handleGoHome = async () => {
    try {
      await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
    } catch (e) {}
    router.replace('/(tabs)');
  };

  return (
    <ThemedView style={styles.container}>
      <LinearGradient
        colors={isDark ? ['#1E1B18', '#0B0A09'] : ['#F9F7F1', '#E5E0CD']}
        style={StyleSheet.absoluteFillObject}
      />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.trophyEmoji}>🏆</Text>
            <ThemedText type="display" style={[styles.title, { color: colors.text }]}>
              GAME OVER!
            </ThemedText>
            {winner && (
              <View style={[styles.winnerBanner, { backgroundColor: Colors.tokens.bodaYellow }]}>
                <Text style={styles.winnerText}>
                  👑 {winner.name.toUpperCase()} WINS!
                </Text>
                <Text style={styles.winnerScore}>{winner.score} pts</Text>
              </View>
            )}
          </View>

          {/* Leaderboard */}
          <View style={styles.leaderboard}>
            <ThemedText type="heading" style={[styles.leaderboardTitle, { color: colors.text }]}>
              FINAL STANDINGS
            </ThemedText>
            {ranked.map((player, index) => (
              <View
                key={index}
                style={[
                  styles.playerRow,
                  {
                    backgroundColor: index === 0
                      ? Colors.tokens.bodaYellow + '30'
                      : colors.cardBackground,
                    borderColor: index === 0
                      ? Colors.tokens.bodaYellow
                      : colors.border,
                    borderWidth: index === 0 ? 3 : 2,
                  }
                ]}
              >
                <View style={[
                  styles.rankBadge,
                  { backgroundColor: PLAYER_COLORS[player.originalIndex % PLAYER_COLORS.length] }
                ]}>
                  <Text style={styles.rankText}>
                    {index < 3 ? MEDALS[index] : `${index + 1}`}
                  </Text>
                </View>
                <ThemedText
                  type="body"
                  style={[
                    styles.playerName,
                    { color: colors.text, fontWeight: index === 0 ? '900' : '600' }
                  ]}
                >
                  {player.name}
                </ThemedText>
                <View>
                  <ThemedText
                    type="display"
                    style={[
                      styles.playerScore,
                      {
                        color: index === 0
                          ? Colors.tokens.bodaYellow
                          : index === 1
                          ? colors.text
                          : colors.textMuted
                      }
                    ]}
                  >
                    {player.score}
                  </ThemedText>
                  <ThemedText type="body" style={{ color: colors.textMuted, fontSize: 11, textAlign: 'right' }}>
                    pts
                  </ThemedText>
                </View>
              </View>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.homeBtn, { backgroundColor: colors.primary, borderColor: colors.border }]}
              onPress={handleGoHome}
            >
              <ThemedText type="heading" style={styles.homeBtnText}>
                🏠 HOME
              </ThemedText>
            </TouchableOpacity>
          </View>

          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    gap: 10,
  },
  trophyEmoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 42,
    letterSpacing: 3,
    textAlign: 'center',
  },
  winnerBanner: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    gap: 2,
    marginTop: 8,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 4,
  },
  winnerText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 2,
  },
  winnerScore: {
    color: '#000000',
    fontSize: 14,
    fontWeight: '700',
  },
  leaderboard: {
    gap: 10,
    marginBottom: 32,
  },
  leaderboardTitle: {
    fontSize: 14,
    letterSpacing: 3,
    marginBottom: 8,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    padding: 12,
    gap: 14,
  },
  rankBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  playerName: {
    flex: 1,
    fontSize: 16,
  },
  playerScore: {
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'right',
  },
  actions: {
    gap: 12,
  },
  homeBtn: {
    paddingVertical: 18,
    borderRadius: 12,
    borderWidth: 3,
    alignItems: 'center',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  homeBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    letterSpacing: 2,
  },
});
