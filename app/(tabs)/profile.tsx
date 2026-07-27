import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';
import React, { useState, useCallback, useEffect } from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Href, router, useFocusEffect } from 'expo-router';
import { getGameStats, GameStats } from '@/utils/db';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
    const { colors, theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';
    const [stats, setStats] = useState<GameStats>({ gamesPlayed: 0, bestScore: 0 });

    // Refresh statistics whenever the profile screen gets focus
    useFocusEffect(
        useCallback(() => {
            let active = true;
            const fetchStats = async () => {
                const s = await getGameStats();
                if (active) {
                    setStats(s);
                }
            };
            fetchStats();
            return () => {
                active = false;
            };
        }, [])
    );

    return (
        <ThemedView style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <ThemedText type="display" style={[styles.title, { color: colors.text }]}>
                            Profile
                        </ThemedText>
                    </View>
 
                    {/* Profile Card */}
                    <View style={[styles.profileCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                        <View style={styles.avatarContainer}>
                            <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
                                <FontAwesome name="user" size={42} color="#FFFFFF" />
                            </View>
                        </View>
                        <ThemedText type="heading" style={[styles.profileName, { color: colors.text }]}>
                            Guest Player
                        </ThemedText>
                        <ThemedText type="body" style={[styles.profileSub, { color: colors.textMuted }]}>
                            Sign in to save your progress
                        </ThemedText>
                        <TouchableOpacity style={[styles.signInBtn, { backgroundColor: colors.primary }]}>
                            <ThemedText type="body" style={styles.signInText}>
                                Sign In with Google
                            </ThemedText>
                        </TouchableOpacity>
                    </View>

                    {/* Stats */}
                    <View style={styles.statsGrid}>
                        <View style={[styles.statItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                            <ThemedText type="display" style={[styles.statNumber, { color: colors.primary }]}>
                                {stats.gamesPlayed}
                            </ThemedText>
                            <ThemedText type="body" style={[styles.statLabel, { color: colors.textMuted }]}>
                                Games Played
                            </ThemedText>
                        </View>
                        <View style={[styles.statItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                            <ThemedText type="display" style={[styles.statNumber, { color: Colors.tokens.nairobiLime }]}>
                                {stats.bestScore}
                            </ThemedText>
                            <ThemedText type="body" style={[styles.statLabel, { color: colors.textMuted }]}>
                                Best Score
                            </ThemedText>
                        </View>
                    </View>

                    {/* Settings */}
                    <View style={styles.section}>
                        <ThemedText type="heading" style={[styles.sectionTitle, { color: colors.text }]}>
                            Settings
                        </ThemedText>

                        <TouchableOpacity
                            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
                            onPress={toggleTheme}
                        >
                            <View style={styles.settingLeft}>
                                <ThemedText style={styles.settingIcon}>{isDark ? '🌙' : '☀️'}</ThemedText>
                                <ThemedText type="body" style={[styles.settingLabel, { color: colors.text }]}>
                                    {isDark ? 'Dark Mode' : 'Light Mode'}
                                </ThemedText>
                            </View>
                            <View style={[styles.toggleBadge, { backgroundColor: isDark ? colors.primary : colors.muted }]}>
                                <ThemedText type="body" style={styles.toggleBadgeText}>
                                    {isDark ? 'ON' : 'OFF'}
                                </ThemedText>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
                            onPress={() => router.push('/tutorial' as Href)}
                        >
                            <View style={styles.settingLeft}>
                                <ThemedText style={styles.settingIcon}>🎮</ThemedText>
                                <ThemedText type="body" style={[styles.settingLabel, { color: colors.text }]}>
                                    Tutorial
                                </ThemedText>
                            </View>
                            <ThemedText style={[styles.settingArrow, { color: colors.textMuted }]}>›</ThemedText>
                        </TouchableOpacity>

                        <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
                            <View style={styles.settingLeft}>
                                <ThemedText style={styles.settingIcon}>💬</ThemedText>
                                <ThemedText type="body" style={[styles.settingLabel, { color: colors.text }]}>
                                    Feedback
                                </ThemedText>
                            </View>
                            <ThemedText style={[styles.settingArrow, { color: colors.textMuted }]}>›</ThemedText>
                        </TouchableOpacity>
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
    profileCard: {
        padding: 24,
        borderRadius: 12,
        borderWidth: 3,
        alignItems: 'center',
        shadowOffset: { width: 3, height: 3 },
        shadowOpacity: 0.2,
        shadowRadius: 0,
        elevation: 4,
    },
    avatarContainer: {
        marginBottom: 12,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#000',
    },
    avatarText: {
        fontSize: 40,
    },
    profileName: {
        fontSize: 22,
        fontWeight: '700',
    },
    profileSub: {
        fontSize: 14,
        marginTop: 4,
    },
    signInBtn: {
        marginTop: 16,
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#000',
    },
    signInText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 20,
    },
    statItem: {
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
        fontSize: 24,
        fontWeight: '700',
    },
    statLabel: {
        fontSize: 11,
        marginTop: 4,
    },
    section: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 8,
        borderWidth: 2,
        marginBottom: 10,
        shadowOffset: { width: 2, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 0,
        elevation: 2,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    settingIcon: {
        fontSize: 20,
    },
    settingLabel: {
        fontSize: 15,
        fontWeight: '500',
    },
    settingArrow: {
        fontSize: 20,
    },
    toggleBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
    },
    toggleBadgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    footerSpacing: {
        height: 20,
    },
});

