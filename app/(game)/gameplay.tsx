import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import { useGyroscope } from '@/hooks/useGyroscope';
import { useTimer } from '@/hooks/useTimer';
import { WORDS, Word } from '@/data/words';
import { incrementGamesPlayed, updateBestScore, getGameStats } from '@/utils/db';
import * as Haptics from 'expo-haptics';
import * as ScreenOrientation from 'expo-screen-orientation';
import { Audio } from 'expo-av';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState, useRef } from 'react';
import {
    Dimensions,
    StyleSheet,
    TouchableOpacity,
    View,
    Text,
    Alert,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const shuffleArray = (array: Word[]) => {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
};

export default function GameplayScreen() {
    const { colors, theme } = useTheme();
    const { category, mode, multiplayer, players: playersParam, scores: scoresParam, currentPlayerIndex: currentPlayerIndexParam, turnNumber: turnNumberParam, maxTurns: maxTurnsParam } = useLocalSearchParams<{
      category?: string;
      mode?: string;
      multiplayer?: string;
      players?: string;
      scores?: string;
      currentPlayerIndex?: string;
      turnNumber?: string;
      maxTurns?: string;
    }>();
    
    const categoryId = category || 'celebrities';
    const gameMode = mode || 'classic';
    const isDark = theme === 'dark';

    // Multiplayer state
    const isMultiplayer = multiplayer === 'true';
    const players: string[] = playersParam ? JSON.parse(decodeURIComponent(playersParam)) : [];
    const scores: number[] = scoresParam ? JSON.parse(decodeURIComponent(scoresParam)) : [];
    const currentPlayerIndex = parseInt(currentPlayerIndexParam || '0', 10);
    const turnNumber = parseInt(turnNumberParam || '1', 10);
    const maxTurns = parseInt(maxTurnsParam || '5', 10);
    const currentPlayer = isMultiplayer ? players[currentPlayerIndex] : null;

    // Game stats state
    const [score, setScore] = useState(0);
    const [skipped, setSkipped] = useState(0);
    const [wordIndex, setWordIndex] = useState(0);
    const [shuffledWords, setShuffledWords] = useState<Word[]>([]);
    const [state, setState] = useState<'idle' | 'playing' | 'correct' | 'skip' | 'ended'>('playing');
    const [countdown, setCountdown] = useState<number | null>(3);
    const [highScore, setHighScore] = useState(0);
    const [statsSaved, setStatsSaved] = useState(false);

    // Track active sounds to unload them
    const soundRef = useRef<Audio.Sound | null>(null);

    // Initialize words based on category
    useEffect(() => {
        const categoryWords = WORDS.filter(w => w.category === categoryId);
        const filteredWords = gameMode === 'classic' 
            ? categoryWords 
            : categoryWords.filter(w => w.modeCompatibility.includes(gameMode as any));
        
        // Fallback if no specific words found
        const finalWords = filteredWords.length > 0 ? filteredWords : WORDS;
        setShuffledWords(shuffleArray(finalWords));
        setWordIndex(0);
        setStatsSaved(false);

        // Fetch current high score to display at the end
        const fetchHighScore = async () => {
            const s = await getGameStats();
            setHighScore(s.bestScore);
        };
        fetchHighScore();
    }, [categoryId, gameMode]);

    // Lock screen orientation to landscape on mount, restore portrait on unmount
    useEffect(() => {
        async function lock() {
            try {
                await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE);
            } catch (e) {
                console.warn('Failed to lock landscape orientation', e);
            }
        }
        lock();

        return () => {
            async function unlock() {
                try {
                    await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
                } catch (e) {
                    console.warn('Failed to lock portrait orientation', e);
                }
            }
            unlock();
            
            // Cleanup sound on unmount
            if (soundRef.current) {
                soundRef.current.unloadAsync().catch(() => {});
            }
        };
    }, []);

    // Timer hook configuration
    const { timeLeft, isRunning, start, reset, getTimerColor, formattedTime } = useTimer({
        duration: 60,
        onComplete: () => {
            if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            }
            handleGameEnd();
        },
    });

    // Tilt sensor hook configuration
    const { isTiltedDown, isTiltedUp, isLocked, pitch } = useGyroscope({
        threshold: 0.55,
        neutralThreshold: 0.25,
        pollingInterval: 100,
    });

    // Handle game completion
    const handleGameEnd = async () => {
        setState('ended');
        reset();
        if (!statsSaved) {
            setStatsSaved(true);
            await incrementGamesPlayed();
            await updateBestScore(score + (isMultiplayer ? 0 : 0)); // only update global in solo
            if (!isMultiplayer) {
              const freshStats = await getGameStats();
              setHighScore(freshStats.bestScore);
            }
        }
        if (isMultiplayer) {
            // Update this player's score and move on
            const updatedScores = [...scores];
            updatedScores[currentPlayerIndex] = (updatedScores[currentPlayerIndex] || 0) + score;

            const nextPlayerIndex = (currentPlayerIndex + 1) % players.length;
            const nextTurnNumber = turnNumber + 1;
            const totalTurnsMax = maxTurns * players.length;

            const playersEncoded = encodeURIComponent(JSON.stringify(players));
            const scoresEncoded = encodeURIComponent(JSON.stringify(updatedScores));

            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);

            if (nextTurnNumber > totalTurnsMax) {
                // All turns done — go to results
                router.replace(`/results?players=${playersEncoded}&scores=${scoresEncoded}` as any);
            } else {
                // Next player's turn
                router.replace(
                    `/interstitial?category=${categoryId}&mode=${gameMode}&players=${playersEncoded}&scores=${scoresEncoded}&currentPlayerIndex=${nextPlayerIndex}&turnNumber=${nextTurnNumber}&maxTurns=${maxTurns}` as any
                );
            }
        }
    };

    // Play chime/buzz sound effects
    const playSound = async (type: 'correct' | 'skip') => {
        try {
            // Unload previous sound if still playing
            if (soundRef.current) {
                await soundRef.current.unloadAsync().catch(() => {});
            }

            const soundAsset = type === 'correct'
                ? require('../../assets/sounds/correct.wav')
                : require('../../assets/sounds/skip.wav');
            
            const { sound } = await Audio.Sound.createAsync(
                soundAsset,
                { shouldPlay: true }
            );
            
            soundRef.current = sound;
            sound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded && status.didJustFinish) {
                    sound.unloadAsync().catch(() => {});
                }
            });
        } catch (e) {
            console.warn('Failed to play sound effect', e);
        }
    };

    // Correct / Guess handler
    const handleCorrect = () => {
        if (state !== 'playing' || countdown !== null) return;
        setScore(prev => prev + 10);
        setState('correct');
        if (Platform.OS !== 'web') {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        }
        playSound('correct');
        
        setTimeout(() => {
            setWordIndex(prev => {
                const nextIndex = prev + 1;
                if (nextIndex >= shuffledWords.length) {
                    handleGameEnd();
                }
                return nextIndex;
            });
            setState('playing');
        }, 800);
    };

    // Skip / Pass handler
    const handleSkip = () => {
        if (state !== 'playing' || countdown !== null) return;
        setSkipped(prev => prev + 1);
        setState('skip');
        if (Platform.OS !== 'web') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        }
        playSound('skip');
        
        setTimeout(() => {
            setWordIndex(prev => {
                const nextIndex = prev + 1;
                if (nextIndex >= shuffledWords.length) {
                    handleGameEnd();
                }
                return nextIndex;
            });
            setState('playing');
        }, 800);
    };

    const tiltProcessedRef = useRef(false);

    // Reset processed flag when user returns phone to vertical (neutral zone)
    useEffect(() => {
        if (!isTiltedDown && !isTiltedUp) {
            tiltProcessedRef.current = false;
        }
    }, [isTiltedDown, isTiltedUp]);

    // Handle sensor signals
    useEffect(() => {
        if (state === 'playing' && countdown === null) {
            if (isTiltedDown && !tiltProcessedRef.current) {
                tiltProcessedRef.current = true;
                handleCorrect();
            } else if (isTiltedUp && !tiltProcessedRef.current) {
                tiltProcessedRef.current = true;
                handleSkip();
            }
        }
    }, [isTiltedDown, isTiltedUp, state, countdown]);

    // 3-Second countdown effect
    useEffect(() => {
        if (countdown === null) return;

        if (countdown > 0) {
            const timer = setTimeout(() => {
                setCountdown(countdown - 1);
                if (Platform.OS !== 'web') {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                }
            }, 1000);
            return () => clearTimeout(timer);
        } else {
            // Displays 'GO!' briefly
            const timer = setTimeout(() => {
                setCountdown(null);
                if (Platform.OS !== 'web') {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                }
                start();
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [countdown]);

    // Exit early alert
    const handleExit = () => {
        if (Platform.OS === 'web') {
            const confirmQuit = window.confirm("Are you sure you want to quit this game?");
            if (confirmQuit) {
                reset();
                router.replace('/(tabs)');
            }
        } else {
            Alert.alert(
                "Quit Game?",
                "Are you sure you want to exit this game?",
                [
                    { text: "Cancel", style: "cancel" },
                    {
                        text: "Quit",
                        style: "destructive",
                        onPress: async () => {
                            reset();
                            await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
                            router.replace('/(tabs)');
                        }
                    }
                ]
            );
        }
    };

    // Restart game callback
    const handlePlayAgain = () => {
        setScore(0);
        setSkipped(0);
        setWordIndex(0);
        setShuffledWords(shuffleArray(shuffledWords.length > 0 ? shuffledWords : WORDS));
        setStatsSaved(false);
        setCountdown(3);
        setState('playing');
    };

    const currentWord = shuffledWords[wordIndex];

    const getModeDisplay = () => {
        switch (gameMode) {
            case 'classic': return '🎭 Classic';
            case 'taboo': return '🚫 Taboo';
            case 'oneword': return '🔤 One Word';
            case 'reverse': return '🔄 Reverse';
            case 'soundonly': return '🔊 Sound';
            default: return '🎭 Game';
        }
    };

    // 1. COUNTDOWN SCREEN
    if (countdown !== null) {
        return (
            <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
                <View style={styles.countdownContainer}>
                    <Text style={[styles.countdownText, { color: colors.primary, fontFamily: 'Bungee' }]}>
                        {countdown === 0 ? 'GO!' : countdown}
                    </Text>
                    <ThemedText type="heading" style={[styles.countdownPrompt, { color: colors.textMuted }]}>
                        PLACE THE PHONE ON YOUR FOREHEAD!
                    </ThemedText>
                </View>
            </View>
        );
    }

    // 2. CORRECT STATE FLASH SCREEN
    if (state === 'correct') {
        return (
            <View style={[styles.container, { backgroundColor: Colors.tokens.nairobiLime, justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={[styles.feedbackText, { fontFamily: 'Bungee' }]}>
                    ✅ CORRECT!
                </Text>
            </View>
        );
    }

    // 3. SKIP STATE FLASH SCREEN
    if (state === 'skip') {
        return (
            <View style={[styles.container, { backgroundColor: Colors.tokens.bodaYellow, justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={[styles.feedbackText, { fontFamily: 'Bungee' }]}>
                    ⏭️ SKIP!
                </Text>
            </View>
        );
    }

    // 4. ROUND ENDED SUMMARY SCREEN
    if (state === 'ended') {
        return (
            <View style={[styles.container, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
                <View style={styles.resultContainer}>
                    <ThemedText type="display" style={[styles.resultTitle, { color: colors.text }]}>
                        ROUND OVER! 🎉
                    </ThemedText>
                    
                    <View style={styles.resultStatsRow}>
                        <View style={[styles.statBox, { borderColor: colors.border, backgroundColor: colors.cardBackground }]}>
                            <ThemedText type="display" style={{ color: colors.primary }}>{score}</ThemedText>
                            <ThemedText type="body" style={{ color: colors.textMuted }}>Score</ThemedText>
                        </View>
                        <View style={[styles.statBox, { borderColor: colors.border, backgroundColor: colors.cardBackground }]}>
                            <ThemedText type="display" style={{ color: Colors.tokens.bodaYellow }}>{skipped}</ThemedText>
                            <ThemedText type="body" style={{ color: colors.textMuted }}>Skipped</ThemedText>
                        </View>
                        <View style={[styles.statBox, { borderColor: colors.border, backgroundColor: colors.cardBackground }]}>
                            <ThemedText type="display" style={{ color: Colors.tokens.nairobiLime }}>{highScore}</ThemedText>
                            <ThemedText type="body" style={{ color: colors.textMuted }}>High Score</ThemedText>
                        </View>
                    </View>

                    <View style={styles.resultActions}>
                        <TouchableOpacity
                            style={[styles.exitBtn, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
                            onPress={async () => {
                                await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
                                router.replace('/(tabs)');
                            }}
                        >
                            <ThemedText type="heading" style={styles.exitBtnText}>
                                HOME
                            </ThemedText>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.restartBtn, { backgroundColor: colors.primary, borderColor: colors.border }]}
                            onPress={handlePlayAgain}
                        >
                            <ThemedText type="heading" style={styles.restartBtnText}>
                                PLAY AGAIN 🚀
                            </ThemedText>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        );
    }

    // 5. MAIN GAMEPLAY SCREEN
    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]} edges={['left', 'right']}>
            <View style={styles.gameContent}>
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.headerLeft}>
                        <TouchableOpacity
                            style={[styles.closeButton, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
                            onPress={handleExit}
                        >
                            <Text style={[styles.closeButtonText, { color: colors.text }]}>✕</Text>
                        </TouchableOpacity>
                        <ThemedText type="heading" style={[styles.scoreText, { color: colors.text }]}>⭐ {score}   ⏭️ {skipped}</ThemedText>
                    </View>
                    <View style={styles.headerCenter}>
                        {isMultiplayer && currentPlayer ? (
                            <View style={[styles.badge, { backgroundColor: Colors.tokens.matatuPink + '30', borderColor: Colors.tokens.matatuPink }]}>
                                <ThemedText type="body" style={{ color: Colors.tokens.matatuPink, fontWeight: '700', fontSize: 13 }}>👤 {currentPlayer}</ThemedText>
                            </View>
                        ) : (
                            <View style={[styles.badge, { backgroundColor: colors.primary + '20', borderColor: colors.border }]}>
                                <ThemedText type="body" style={{ color: colors.primary, fontWeight: '700', fontSize: 13 }}>{getModeDisplay()}</ThemedText>
                            </View>
                        )}
                    </View>
                    <View style={styles.headerRight}>
                        <ThemedText type="mono" style={[styles.timer, { color: getTimerColor(colors) }]}>⏱️ {formattedTime}</ThemedText>
                    </View>
                </View>
                {/* Body Area */}
                <View style={styles.bodyGrid}>
                    {/* Word Card (Fill Screen) */}
                    <View style={styles.wordSection}>
                        <View style={[styles.wordCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                            <Text
                                numberOfLines={2}
                                adjustsFontSizeToFit
                                style={[styles.wordText, { color: colors.text, fontFamily: 'Bungee' }]}
                            >
                                {currentWord ? currentWord.word.toUpperCase() : 'LOADING...'}
                            </Text>
                            {/* Banned Words for Taboo Mode */}
                            {gameMode === 'taboo' && currentWord?.bannedWords && (
                                <View style={styles.bannedSection}>
                                    <ThemedText type="mono" style={[styles.bannedTitle, { color: Colors.tokens.signalRed }]}>DO NOT SAY:</ThemedText>
                                    <View style={styles.bannedRow}>
                                        {currentWord.bannedWords.map((bw, idx) => (
                                            <View key={idx} style={[styles.bannedBadge, { borderColor: colors.border, backgroundColor: colors.background }]}>
                                                <ThemedText type="body" style={styles.bannedBadgeText}>{bw.toUpperCase()}</ThemedText>
                                            </View>
                                        ))}
                                    </View>
                                </View>
                            )}
                        </View>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    countdownContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    countdownText: {
        fontSize: 130,
        textAlign: 'center',
    },
    countdownPrompt: {
        fontSize: 16,
        letterSpacing: 2,
        marginTop: 10,
        textAlign: 'center',
    },
    feedbackText: {
        fontSize: 54,
        color: '#14110F',
        letterSpacing: 2,
    },
    gameContent: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 10,
        justifyContent: 'space-between',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 50,
        width: '100%',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        alignItems: 'center',
        justifyContent: 'center',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 3,
    },
    closeButtonText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    scoreText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerCenter: {
        alignItems: 'center',
    },
    badge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 6,
        borderWidth: 2,
    },
    headerRight: {
        alignItems: 'flex-end',
    },
    timer: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    bodyGrid: {
        flex: 1,
        flexDirection: 'row',
        gap: 16,
        marginTop: 8,
        marginBottom: 8,
    },
    wordSection: {
        flex: 1,
        height: '100%',
        justifyContent: 'center',
    },
    wordCard: {
        flex: 1,
        borderRadius: 12,
        borderWidth: 3,
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowOffset: { width: 4, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 4,
    },
    wordText: {
        fontSize: 46,
        textAlign: 'center',
        letterSpacing: 1,
    },
    bannedSection: {
        marginTop: 14,
        alignItems: 'center',
        width: '100%',
    },
    bannedTitle: {
        fontSize: 11,
        fontWeight: '900',
        marginBottom: 4,
        letterSpacing: 1,
    },
    bannedRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 6,
    },
    bannedBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 4,
        borderWidth: 1.5,
    },
    bannedBadgeText: {
        fontSize: 10,
        fontWeight: '600',
    },
    tiltSection: {
        flex: 1.2,
        height: '100%',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tiltArrowContainer: {
        alignItems: 'center',
        gap: 10,
        width: '100%',
    },
    tiltIndicator: {
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#000',
    },
    tiltLine: {
        width: 3,
        height: 26,
        borderRadius: 1.5,
    },
    resultContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
        width: '90%',
    },
    resultTitle: {
        fontSize: 42,
        textAlign: 'center',
        letterSpacing: 2,
    },
    resultStatsRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginVertical: 20,
        width: '100%',
    },
    statBox: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        borderWidth: 2,
        alignItems: 'center',
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 3,
    },
    resultActions: {
        flexDirection: 'row',
        gap: 16,
        width: '100%',
        justifyContent: 'center',
        marginTop: 10,
    },
    exitBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 8,
        borderWidth: 3,
        alignItems: 'center',
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 4,
    },
    exitBtnText: {
        fontSize: 14,
    },
    restartBtn: {
        flex: 2,
        paddingVertical: 14,
        borderRadius: 8,
        borderWidth: 3,
        alignItems: 'center',
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 0,
        elevation: 4,
    },
    restartBtnText: {
        fontSize: 14,
        color: '#FFFFFF',
        letterSpacing: 1,
    },
});