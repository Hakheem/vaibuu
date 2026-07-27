import AsyncStorage from '@react-native-async-storage/async-storage';

const GAMES_PLAYED_KEY = '@vaibuu_games_played';
const BEST_SCORE_KEY = '@vaibuu_best_score';

export interface GameStats {
    gamesPlayed: number;
    bestScore: number;
}

export const getGameStats = async (): Promise<GameStats> => {
    try {
        const gamesPlayedVal = await AsyncStorage.getItem(GAMES_PLAYED_KEY);
        const bestScoreVal = await AsyncStorage.getItem(BEST_SCORE_KEY);
        
        return {
            gamesPlayed: gamesPlayedVal ? parseInt(gamesPlayedVal, 10) : 0,
            bestScore: bestScoreVal ? parseInt(bestScoreVal, 10) : 0,
        };
    } catch (e) {
        console.error('Failed to fetch game stats', e);
        return { gamesPlayed: 0, bestScore: 0 };
    }
};

export const incrementGamesPlayed = async (): Promise<number> => {
    try {
        const stats = await getGameStats();
        const nextGamesPlayed = stats.gamesPlayed + 1;
        await AsyncStorage.setItem(GAMES_PLAYED_KEY, nextGamesPlayed.toString());
        return nextGamesPlayed;
    } catch (e) {
        console.error('Failed to increment games played', e);
        return 0;
    }
};

export const updateBestScore = async (score: number): Promise<boolean> => {
    try {
        const stats = await getGameStats();
        if (score > stats.bestScore) {
            await AsyncStorage.setItem(BEST_SCORE_KEY, score.toString());
            return true; // New high score!
        }
        return false;
    } catch (e) {
        console.error('Failed to update best score', e);
        return false;
    }
};
