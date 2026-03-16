import { create } from 'zustand';
import { type Difficulty, getRandomWord } from '../../data/words';
import { playAccessDeniedSound } from '../engine/soundManager';
import {
    calculateWPM,
    calculateAccuracy,
    calculateHackerScore,
    getRank,
    getDifficulty,
    getFallSpeed,
    getSpawnInterval,
    type RankInfo,
} from '../../utils/scoring';

export interface FallingWord {
    id: string;
    text: string;
    x: number; // percentage (0-100)
    y: number; // pixels from top
    speed: number; // pixels per second
    spawned: number; // timestamp
}

export type GameScreen = 'start' | 'playing' | 'gameover';

interface LeaderboardEntry {
    name: string;
    score: number;
    wpm: number;
    accuracy: number;
    rank: string;
    date: string;
}

interface GameState {
    // Screen state
    screen: GameScreen;

    // Active words
    words: FallingWord[];

    // Scoring
    score: number;
    wpm: number;
    accuracy: number;
    rank: RankInfo;
    difficulty: Difficulty;

    // Counters
    missedCount: number;
    correctWords: number;
    totalAttempts: number;
    totalCharsTyped: number;

    // Timing
    startTime: number;
    elapsedMs: number;
    lastSpawnTime: number;

    // Input
    currentInput: string;
    playerName: string;

    // Game area dimensions
    gameHeight: number;

    // Sound
    isMuted: boolean;

    // Leaderboard
    leaderboard: LeaderboardEntry[];

    // Effects
    showGlitch: boolean;
    destroyedWords: { id: string; text: string; x: number; y: number }[];

    // Actions
    startGame: () => void;
    endGame: () => void;
    quitGame: () => void;
    setScreen: (screen: GameScreen) => void;
    setCurrentInput: (input: string) => void;
    setPlayerName: (name: string) => void;
    setGameHeight: (height: number) => void;
    toggleMute: () => void;
    clearLeaderboard: () => void;
    tick: (deltaMs: number) => void;
    tryMatchWord: () => string | null;
    triggerGlitch: () => void;
}

let wordIdCounter = 0;

function generateWordId(): string {
    wordIdCounter++;
    return `word-${wordIdCounter}-${Date.now()}`;
}

const LEADERBOARD_KEY = 'typehack-leaderboard';
const MAX_MISSED = 5;

function loadLeaderboard(): LeaderboardEntry[] {
    try {
        const data = localStorage.getItem(LEADERBOARD_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

function saveLeaderboard(entries: LeaderboardEntry[]) {
    try {
        localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
    } catch {
        // Silently fail
    }
}

export const useGameStore = create<GameState>((set, get) => ({
    screen: 'start',
    words: [],
    score: 0,
    wpm: 0,
    accuracy: 100,
    rank: getRank(0),
    difficulty: 'slow',
    missedCount: 0,
    correctWords: 0,
    totalAttempts: 0,
    totalCharsTyped: 0,
    startTime: 0,
    elapsedMs: 0,
    lastSpawnTime: 0,
    currentInput: '',
    playerName: 'ANON',
    gameHeight: 600,
    isMuted: false,
    showGlitch: false,
    destroyedWords: [],
    leaderboard: loadLeaderboard(),

    startGame: () => {
        wordIdCounter = 0;
        const now = Date.now();
        set({
            screen: 'playing',
            words: [],
            score: 0,
            wpm: 0,
            accuracy: 100,
            rank: getRank(0),
            difficulty: 'slow',
            missedCount: 0,
            correctWords: 0,
            totalAttempts: 0,
            totalCharsTyped: 0,
            startTime: now,
            elapsedMs: 0,
            lastSpawnTime: now,
            currentInput: '',
            showGlitch: false,
            destroyedWords: [],
        });
    },

    quitGame: () => {
        set({
            screen: 'start',
            words: [],
            currentInput: '',
            showGlitch: false,
            destroyedWords: [],
        });
    },

    endGame: () => {
        const state = get();
        const finalWpm = calculateWPM(state.totalCharsTyped, state.elapsedMs);
        const finalAccuracy = calculateAccuracy(state.correctWords, state.totalAttempts);
        const finalScore = calculateHackerScore(finalWpm, finalAccuracy, state.difficulty);
        const finalRank = getRank(finalScore);

        if (!state.isMuted) {
            playAccessDeniedSound();
        }

        // Save to leaderboard
        const entry: LeaderboardEntry = {
            name: state.playerName || 'ANON',
            score: finalScore,
            wpm: finalWpm,
            accuracy: finalAccuracy,
            rank: finalRank.rank,
            date: new Date().toISOString().split('T')[0],
        };

        const leaderboard = [...state.leaderboard, entry]
            .sort((a, b) => b.score - a.score)
            .slice(0, 10);

        saveLeaderboard(leaderboard);

        set({
            screen: 'gameover',
            score: finalScore,
            wpm: finalWpm,
            accuracy: finalAccuracy,
            rank: finalRank,
            leaderboard,
        });
    },

    setScreen: (screen) => set({ screen }),
    setCurrentInput: (input) => set({ currentInput: input.toLowerCase() }),
    setPlayerName: (name) => set({ playerName: name.toUpperCase() }),
    setGameHeight: (height) => set({ gameHeight: height }),
    toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),
    clearLeaderboard: () => {
        localStorage.removeItem(LEADERBOARD_KEY);
        set({ leaderboard: [] });
    },

    tick: (deltaMs: number) => {
        const state = get();
        if (state.screen !== 'playing') return;

        const now = Date.now();
        const elapsedMs = now - state.startTime;
        const difficulty = getDifficulty(elapsedMs);
        const deltaSeconds = deltaMs / 1000;

        // Update word positions
        let missedCount = state.missedCount;
        const activeWords: FallingWord[] = [];

        for (const word of state.words) {
            const newY = word.y + word.speed * deltaSeconds;
            if (newY >= state.gameHeight) {
                missedCount++;
            } else {
                activeWords.push({ ...word, y: newY });
            }
        }

        // Spawn new words
        const spawnInterval = getSpawnInterval(difficulty);
        let lastSpawnTime = state.lastSpawnTime;
        const newWords: FallingWord[] = [];

        if (now - lastSpawnTime >= spawnInterval) {
            const word = getRandomWord(difficulty);
            const speed = getFallSpeed(difficulty);

            // Generate random X position (5-90% to avoid edges)
            const x = 5 + Math.random() * 85;

            newWords.push({
                id: generateWordId(),
                text: word,
                x,
                y: -20,
                speed: speed + Math.random() * 15,
                spawned: now,
            });
            lastSpawnTime = now;
        }

        // Calculate live stats
        const wpm = calculateWPM(state.totalCharsTyped, elapsedMs);
        const accuracy = calculateAccuracy(state.correctWords, state.totalAttempts || 1);

        // Check game over
        if (missedCount >= MAX_MISSED) {
            set({
                words: [...activeWords, ...newWords],
                missedCount,
                elapsedMs,
                difficulty,
                wpm,
                accuracy,
                lastSpawnTime,
            });
            get().endGame();
            return;
        }

        set({
            words: [...activeWords, ...newWords],
            missedCount,
            elapsedMs,
            difficulty,
            wpm,
            accuracy,
            lastSpawnTime,
        });
    },

    tryMatchWord: () => {
        const state = get();
        const input = state.currentInput.trim().toLowerCase();
        if (!input) return null;

        // Find matching word (first match from top)
        const matchIndex = state.words.findIndex(
            (w) => w.text.toLowerCase() === input
        );

        if (matchIndex !== -1) {
            const matched = state.words[matchIndex];
            const newWords = state.words.filter((_, i) => i !== matchIndex);
            const correctWords = state.correctWords + 1;
            const totalAttempts = state.totalAttempts + 1;
            const totalCharsTyped = state.totalCharsTyped + matched.text.length;
            const elapsedMs = Date.now() - state.startTime;
            const wpm = calculateWPM(totalCharsTyped, elapsedMs);
            const accuracy = calculateAccuracy(correctWords, totalAttempts);
            const score = calculateHackerScore(wpm, accuracy, state.difficulty);

            set({
                words: newWords,
                correctWords,
                totalAttempts,
                totalCharsTyped,
                currentInput: '',
                wpm,
                accuracy,
                score,
                rank: getRank(score),
                destroyedWords: [
                    ...state.destroyedWords,
                    { id: matched.id, text: matched.text, x: matched.x, y: matched.y },
                ],
            });

            // Clean up destroyed words after animation
            setTimeout(() => {
                set((s) => ({
                    destroyedWords: s.destroyedWords.filter((w) => w.id !== matched.id),
                }));
            }, 600);

            return matched.id;
        } else {
            // Wrong word
            set({
                totalAttempts: state.totalAttempts + 1,
                currentInput: '',
            });
            return null;
        }
    },

    triggerGlitch: () => {
        set({ showGlitch: true });
        setTimeout(() => set({ showGlitch: false }), 300);
    },
}));
