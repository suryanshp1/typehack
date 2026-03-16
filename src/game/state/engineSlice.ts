import type { StateCreator } from 'zustand';
import type { GameState, EngineSlice, FallingWord, LeaderboardEntry } from './types';
import { getRank, calculateHackerScore, calculateWPM, calculateAccuracy, getDifficulty, getSpawnInterval, getFallSpeed } from '../../utils/scoring';
import { getRandomWord } from '../../data/words';
import { playAccessDeniedSound } from '../engine/soundManager';
import { saveLeaderboard } from './scoreSlice';

const MAX_MISSED = 5;
let wordIdCounter = 0;

function generateWordId(): string {
    wordIdCounter++;
    return `word-${wordIdCounter}-${Date.now()}`;
}

export const createEngineSlice: StateCreator<GameState, [], [], EngineSlice> = (set, get) => ({
    words: [],
    difficulty: 'slow',
    startTime: 0,
    elapsedMs: 0,
    lastSpawnTime: 0,
    currentInput: '',
    gameHeight: 600,
    destroyedWords: [],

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

    setCurrentInput: (input) => set({ currentInput: input.toLowerCase() }),
    setGameHeight: (height) => set({ gameHeight: height }),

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
});
