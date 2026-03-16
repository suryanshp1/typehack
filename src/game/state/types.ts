import type { Difficulty } from '../../data/words';
import { type RankInfo } from '../../utils/scoring';

export type GameScreen = 'start' | 'playing' | 'gameover';

export interface FallingWord {
    id: string;
    text: string;
    x: number; // percentage (0-100)
    y: number; // pixels from top
    speed: number; // pixels per second
    spawned: number; // timestamp
}

export interface LeaderboardEntry {
    name: string;
    score: number;
    wpm: number;
    accuracy: number;
    rank: string;
    date: string;
}

export interface UISlice {
    screen: GameScreen;
    playerName: string;
    isMuted: boolean;
    showGlitch: boolean;
    setScreen: (screen: GameScreen) => void;
    setPlayerName: (name: string) => void;
    toggleMute: () => void;
    triggerGlitch: () => void;
}

export interface ScoreSlice {
    score: number;
    wpm: number;
    accuracy: number;
    rank: RankInfo;
    missedCount: number;
    correctWords: number;
    totalAttempts: number;
    totalCharsTyped: number;
    leaderboard: LeaderboardEntry[];
    clearLeaderboard: () => void;
}

export interface EngineSlice {
    words: FallingWord[];
    difficulty: Difficulty;
    startTime: number;
    elapsedMs: number;
    lastSpawnTime: number;
    currentInput: string;
    gameHeight: number;
    destroyedWords: { id: string; text: string; x: number; y: number }[];
    startGame: () => void;
    endGame: () => void;
    quitGame: () => void;
    setCurrentInput: (input: string) => void;
    setGameHeight: (height: number) => void;
    tick: (deltaMs: number) => void;
    tryMatchWord: () => string | null;
}

export type GameState = UISlice & ScoreSlice & EngineSlice;
