import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { LinearGradient } from 'expo-linear-gradient';

const MAX_PLAYERS = 8;
const MIN_PLAYERS = 2;

export default function RoomScreen() {
  const { colors, theme } = useTheme();
  const isDark = theme === 'dark';
  const { category, mode } = useLocalSearchParams<{ category?: string; mode?: string }>();

  const [players, setPlayers] = useState<string[]>(['', '']);
  const [inputValue, setInputValue] = useState('');

  const categoryId = category || 'celebrities';
  const gameMode = mode || 'classic';

  const addPlayer = () => {
    if (players.length >= MAX_PLAYERS) {
      Alert.alert('Max Players', `Maximum ${MAX_PLAYERS} players allowed.`);
      return;
    }
    setPlayers(prev => [...prev, '']);
  };

  const updatePlayer = (index: number, name: string) => {
    setPlayers(prev => {
      const updated = [...prev];
      updated[index] = name;
      return updated;
    });
  };

  const removePlayer = (index: number) => {
    if (players.length <= MIN_PLAYERS) {
      Alert.alert('Min Players', `You need at least ${MIN_PLAYERS} players.`);
      return;
    }
    setPlayers(prev => prev.filter((_, i) => i !== index));
  };

  const handleStartGame = () => {
    const validPlayers = players.map(p => p.trim()).filter(p => p.length > 0);
    if (validPlayers.length < MIN_PLAYERS) {
      Alert.alert('Not enough players', `Please add at least ${MIN_PLAYERS} player names.`);
      return;
    }

    // Initialize scores as 0 for all players
    const scores = validPlayers.map(() => 0);
    const playersParam = encodeURIComponent(JSON.stringify(validPlayers));
    const scoresParam = encodeURIComponent(JSON.stringify(scores));

    // Navigate to interstitial for the first player (index 0)
    router.push(
      `/interstitial?category=${categoryId}&mode=${gameMode}&players=${playersParam}&scores=${scoresParam}&currentPlayerIndex=0&turnNumber=1&maxTurns=5` as any
    );
  };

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

  return (
    <ThemedView style={styles.container}>
      <LinearGradient
        colors={isDark ? ['#1E1B18', '#0B0A09'] : ['#F9F7F1', '#E5E0CD']}
        style={StyleSheet.absoluteFillObject}
      />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View style={styles.header}>
              <TouchableOpacity
                style={[styles.backBtn, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
                onPress={() => router.back()}
              >
                <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>←</Text>
              </TouchableOpacity>
              <View style={styles.headerText}>
                <ThemedText type="display" style={[styles.title, { color: colors.text }]}>
                  🎉 PARTY ROOM
                </ThemedText>
                <ThemedText type="body" style={[styles.subtitle, { color: colors.textMuted }]}>
                  Add players then start!
                </ThemedText>
              </View>
            </View>

            {/* Info Banner */}
            <View style={[styles.infoBanner, { backgroundColor: Colors.tokens.shengViolet + '20', borderColor: Colors.tokens.shengViolet }]}>
              <Text style={styles.infoEmoji}>ℹ️</Text>
              <ThemedText type="body" style={[styles.infoText, { color: colors.text }]}>
                Each player gets <Text style={{ fontWeight: '800', color: Colors.tokens.shengViolet }}>up to 5 turns</Text>. You can end the game early anytime!
              </ThemedText>
            </View>

            {/* Players List */}
            <View style={styles.playersSection}>
              <ThemedText type="heading" style={[styles.sectionLabel, { color: colors.text }]}>
                PLAYERS ({players.length}/{MAX_PLAYERS})
              </ThemedText>

              {players.map((player, index) => (
                <View
                  key={index}
                  style={[
                    styles.playerRow,
                    { backgroundColor: colors.cardBackground, borderColor: colors.border }
                  ]}
                >
                  <View style={[styles.playerIndex, { backgroundColor: PLAYER_COLORS[index % PLAYER_COLORS.length] }]}>
                    <Text style={styles.playerIndexText}>{index + 1}</Text>
                  </View>
                  <TextInput
                    style={[styles.playerInput, { color: colors.text }]}
                    placeholder={`Player ${index + 1}`}
                    placeholderTextColor={colors.textMuted}
                    value={player}
                    onChangeText={(text) => updatePlayer(index, text)}
                    maxLength={20}
                    returnKeyType="next"
                  />
                  {players.length > MIN_PLAYERS && (
                    <TouchableOpacity
                      style={[styles.removeBtn, { backgroundColor: Colors.tokens.signalRed + '20' }]}
                      onPress={() => removePlayer(index)}
                    >
                      <Text style={{ color: Colors.tokens.signalRed, fontSize: 16, fontWeight: '700' }}>✕</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}

              {players.length < MAX_PLAYERS && (
                <TouchableOpacity
                  style={[styles.addPlayerBtn, { borderColor: colors.border, backgroundColor: 'transparent' }]}
                  onPress={addPlayer}
                >
                  <Text style={{ color: colors.textMuted, fontSize: 20, marginRight: 8 }}>+</Text>
                  <ThemedText type="body" style={{ color: colors.textMuted }}>Add Player</ThemedText>
                </TouchableOpacity>
              )}
            </View>

            {/* Start Button */}
            <TouchableOpacity
              style={[styles.startBtn, { backgroundColor: colors.primary, borderColor: colors.border }]}
              onPress={handleStartGame}
            >
              <ThemedText type="display" style={styles.startBtnText}>
                🎮 START GAME!
              </ThemedText>
            </TouchableOpacity>

            <View style={{ height: 40 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 24,
  },
  infoEmoji: {
    fontSize: 20,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  playersSection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    letterSpacing: 2,
    marginBottom: 12,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 2,
    marginBottom: 10,
    paddingRight: 12,
    overflow: 'hidden',
  },
  playerIndex: {
    width: 44,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  playerIndexText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  playerInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 14,
  },
  removeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  addPlayerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 2,
    borderStyle: 'dashed',
    marginTop: 4,
  },
  startBtn: {
    paddingVertical: 18,
    borderRadius: 12,
    borderWidth: 3,
    alignItems: 'center',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
    elevation: 6,
  },
  startBtnText: {
    color: '#FFFFFF',
    fontSize: 22,
    letterSpacing: 2,
  },
});
