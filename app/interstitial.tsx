import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';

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

export default function InterstitialScreen() {
  const { colors, theme } = useTheme();
  const isDark = theme === 'dark';
  const {
    category,
    mode,
    players: playersParam,
    scores: scoresParam,
    currentPlayerIndex: currentPlayerIndexParam,
    turnNumber: turnNumberParam,
    maxTurns: maxTurnsParam,
  } = useLocalSearchParams<{
    category?: string;
    mode?: string;
    players?: string;
    scores?: string;
    currentPlayerIndex?: string;
    turnNumber?: string;
    maxTurns?: string;
  }>();

  const players: string[] = playersParam ? JSON.parse(decodeURIComponent(playersParam)) : [];
  const scores: number[] = scoresParam ? JSON.parse(decodeURIComponent(scoresParam)) : [];
  const currentPlayerIndex = parseInt(currentPlayerIndexParam || '0', 10);
  const turnNumber = parseInt(turnNumberParam || '1', 10);
  const maxTurns = parseInt(maxTurnsParam || '5', 10);

  const currentPlayer = players[currentPlayerIndex] || 'Player';
  const playerColor = PLAYER_COLORS[currentPlayerIndex % PLAYER_COLORS.length];

  const totalTurnsPlayed = turnNumber - 1;
  const isFinalTurn = turnNumber > maxTurns * players.length;

  useEffect(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  }, []);

  const handleReady = () => {
    const playersParam = encodeURIComponent(JSON.stringify(players));
    const scoresParam = encodeURIComponent(JSON.stringify(scores));
    router.push(
      `/gameplay?category=${category}&mode=${mode}&multiplayer=true&players=${playersParam}&scores=${scoresParam}&currentPlayerIndex=${currentPlayerIndex}&turnNumber=${turnNumber}&maxTurns=${maxTurns}` as any
    );
  };

  const handleEndGame = () => {
    const playersParam = encodeURIComponent(JSON.stringify(players));
    const scoresParam = encodeURIComponent(JSON.stringify(scores));
    router.replace(
      `/results?players=${playersParam}&scores=${scoresParam}` as any
    );
  };

  const confirmEndGame = () => {
    if (Platform.OS === 'web') {
      if (window.confirm('End the game early?')) handleEndGame();
    } else {
      Alert.alert(
        'End Game?',
        'Show the leaderboard now?',
        [
          { text: 'Keep Playing', style: 'cancel' },
          { text: 'End Game 🏆', style: 'destructive', onPress: handleEndGame },
        ]
      );
    }
  };

  // Show scoreboard summary above the call to action
  const sortedScores = players
    .map((name, i) => ({ name, score: scores[i] || 0 }))
    .sort((a, b) => b.score - a.score);

  return (
    <View style={[styles.container, { backgroundColor: playerColor }]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Turn info */}
          <View style={styles.turnBadge}>
            <Text style={styles.turnBadgeText}>
              Turn {turnNumber} of {maxTurns * players.length}
            </Text>
          </View>

          {/* Player name */}
          <View style={styles.playerSection}>
            <Text style={styles.handoffLabel}>HAND THE PHONE TO</Text>
            <Text style={styles.playerName}>{currentPlayer.toUpperCase()}</Text>
            <Text style={styles.handoffEmoji}>📱👋</Text>
          </View>

          {/* Mini Scoreboard */}
          {totalTurnsPlayed > 0 && (
            <View style={[styles.scoreboard, { backgroundColor: 'rgba(0,0,0,0.2)' }]}>
              <Text style={styles.scoreboardTitle}>🏆 CURRENT STANDINGS</Text>
              {sortedScores.slice(0, 5).map((p, i) => (
                <View key={i} style={styles.scoreRow}>
                  <Text style={styles.scoreRank}>{i === 0 ? '👑' : `${i + 1}.`}</Text>
                  <Text style={styles.scoreName}>{p.name}</Text>
                  <Text style={styles.scoreValue}>{p.score} pts</Text>
                </View>
              ))}
            </View>
          )}

          {/* CTA Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.readyBtn, { backgroundColor: '#FFFFFF' }]}
              onPress={handleReady}
            >
              <Text style={[styles.readyBtnText, { color: playerColor }]}>
                {currentPlayer.toUpperCase()} IS READY! 🎮
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.endBtn, { backgroundColor: 'rgba(0,0,0,0.2)', borderColor: 'rgba(255,255,255,0.4)' }]}
              onPress={confirmEndGame}
            >
              <Text style={styles.endBtnText}>See Leaderboard 🏆</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 20,
  },
  turnBadge: {
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 100,
  },
  turnBadgeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
  },
  playerSection: {
    alignItems: 'center',
    gap: 8,
  },
  handoffLabel: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 3,
  },
  playerName: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: '900',
    letterSpacing: 2,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  handoffEmoji: {
    fontSize: 36,
    marginTop: 4,
  },
  scoreboard: {
    width: '100%',
    borderRadius: 16,
    padding: 16,
    gap: 8,
  },
  scoreboardTitle: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 4,
    textAlign: 'center',
  },
  scoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  scoreRank: {
    fontSize: 16,
    width: 28,
    textAlign: 'center',
  },
  scoreName: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  scoreValue: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  actions: {
    width: '100%',
    gap: 12,
  },
  readyBtn: {
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 0,
    elevation: 6,
  },
  readyBtnText: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  endBtn: {
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 2,
    alignItems: 'center',
  },
  endBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
