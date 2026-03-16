import type { StateCreator } from 'zustand';
import type { GameState, ScoreSlice, LeaderboardEntry } from './types';
import { getRank } from '../../utils/scoring';

const LEADERBOARD_KEY = 'typehack-leaderboard';

function loadLeaderboard(): LeaderboardEntry[] {
    try {
        const data = localStorage.getItem(LEADERBOARD_KEY);
        return data ? JSON.parse(data) : [];
    } catch {
        return [];
    }
}

export function saveLeaderboard(entries: LeaderboardEntry[]) {
    try {
        localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(entries));
    } catch {
        // Silently fail
    }
}

export const createScoreSlice: StateCreator<GameState, [], [], ScoreSlice> = (set) => ({
    score: 0,
    wpm: 0,
    accuracy: 100,
    rank: getRank(0),
    missedCount: 0,
    correctWords: 0,
    totalAttempts: 0,
    totalCharsTyped: 0,
    leaderboard: loadLeaderboard(),

    clearLeaderboard: () => {
        localStorage.removeItem(LEADERBOARD_KEY);
        set({ leaderboard: [] });
    },
});
