import { CATEGORIES, WORDS, Word } from '@/data/words';
import React, { ReactNode, createContext, useCallback, useContext, useState } from 'react';

export type GameMode = 'classic' | 'taboo' | 'oneword' | 'reverse' | 'soundonly';
export type GameState = 'idle' | 'playing' | 'correct' | 'skip' | 'timeout' | 'ended';

interface GameContextType {
    currentWord: Word | null;
    score: number;
    skipped: number;
    roundNumber: number;
    maxRounds: number;
    mode: GameMode;
    state: GameState;
    categoryId: string | null;
    startRound: (categoryId: string, mode: GameMode) => void;
    handleCorrect: () => void;
    handleSkip: () => void;
    endRound: () => void;
    resetGame: () => void;
    getWordsForCategory: (categoryId: string) => Word[];
    getCategories: () => typeof CATEGORIES;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentWord, setCurrentWord] = useState<Word | null>(null);
    const [score, setScore] = useState(0);
    const [skipped, setSkipped] = useState(0);
    const [roundNumber, setRoundNumber] = useState(0);
    const [maxRounds] = useState(10);
    const [mode, setMode] = useState<GameMode>('classic');
    const [state, setState] = useState<GameState>('idle');
    const [categoryId, setCategoryId] = useState<string | null>(null);
    const [usedWords, setUsedWords] = useState<string[]>([]);

    const getWordsForCategory = useCallback((categoryId: string): Word[] => {
        return WORDS.filter(w => w.category === categoryId);
    }, []);

    const getRandomWord = useCallback((words: Word[]): Word | null => {
        const available = words.filter(w => !usedWords.includes(w.id));
        if (available.length === 0) return null;
        const randomIndex = Math.floor(Math.random() * available.length);
        return available[randomIndex];
    }, [usedWords]);

    const startRound = useCallback((categoryId: string, mode: GameMode) => {
        const words = getWordsForCategory(categoryId);
        const word = getRandomWord(words);

        if (!word) {
            // No more words, end game
            setState('ended');
            return;
        }

        setCurrentWord(word);
        setMode(mode);
        setCategoryId(categoryId);
        setState('playing');
        setUsedWords(prev => [...prev, word.id]);
        setRoundNumber(prev => prev + 1);
    }, [getWordsForCategory, getRandomWord]);

    const handleCorrect = useCallback(() => {
        if (state !== 'playing' || !currentWord) return;
        setScore(prev => prev + 10);
        setState('correct');
        // Auto-advance after a short delay
        setTimeout(() => {
            if (categoryId) {
                startRound(categoryId, mode);
            }
        }, 800);
    }, [state, currentWord, categoryId, mode, startRound]);

    const handleSkip = useCallback(() => {
        if (state !== 'playing' || !currentWord) return;
        setSkipped(prev => prev + 1);
        setState('skip');
        setTimeout(() => {
            if (categoryId) {
                startRound(categoryId, mode);
            }
        }, 800);
    }, [state, currentWord, categoryId, mode, startRound]);

    const endRound = useCallback(() => {
        setState('ended');
    }, []);

    const resetGame = useCallback(() => {
        setScore(0);
        setSkipped(0);
        setRoundNumber(0);
        setCurrentWord(null);
        setState('idle');
        setUsedWords([]);
        setCategoryId(null);
    }, []);

    const getCategories = useCallback(() => CATEGORIES, []);

    return (
        <GameContext.Provider
            value={{
                currentWord,
                score,
                skipped,
                roundNumber,
                maxRounds,
                mode,
                state,
                categoryId,
                startRound,
                handleCorrect,
                handleSkip,
                endRound,
                resetGame,
                getWordsForCategory,
                getCategories,
            }}
        >
            {children}
        </GameContext.Provider>
    );
};

export const useGame = () => {
    const context = useContext(GameContext);
    if (!context) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};
