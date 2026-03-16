import type { Difficulty } from '../data/words';

/**
 * Calculate Words Per Minute
 * WPM = (characters typed / 5) / minutes elapsed
 */
export function calculateWPM(totalCharsTyped: number, elapsedMs: number): number {
    if (elapsedMs <= 0) return 0;
    const minutes = elapsedMs / 60000;
    const words = totalCharsTyped / 5;
    return Math.round(words / minutes);
}

/**
 * Calculate typing accuracy as a percentage
 */
export function calculateAccuracy(correctWords: number, totalAttempts: number): number {
    if (totalAttempts <= 0) return 100;
    return Math.round((correctWords / totalAttempts) * 100);
}

/**
 * Get difficulty multiplier for score calculation
 */
export function getDifficultyMultiplier(difficulty: Difficulty): number {
    switch (difficulty) {
        case 'slow': return 1.0;
        case 'medium': return 1.5;
        case 'fast': return 2.0;
        case 'insane': return 3.0;
        default: return 1.0;
    }
}

/**
 * Calculate hacker score
 * score = WPM × (accuracy/100) × difficultyMultiplier
 */
export function calculateHackerScore(
    wpm: number,
    accuracy: number,
    difficulty: Difficulty
): number {
    const multiplier = getDifficultyMultiplier(difficulty);
    return Math.round(wpm * (accuracy / 100) * multiplier);
}

/**
 * Rank tiers based on hacker score
 */
export type Rank = 'Script Kiddie' | 'Junior Hacker' | 'Security Analyst' | 'Elite Hacker' | 'Cyber God';

export interface RankInfo {
    rank: Rank;
    minScore: number;
    color: string;
    emoji: string;
}

export const RANKS: RankInfo[] = [
    { rank: 'Cyber God', minScore: 1200, color: '#ff00ff', emoji: '👾' },
    { rank: 'Elite Hacker', minScore: 800, color: '#00ff9f', emoji: '🔓' },
    { rank: 'Security Analyst', minScore: 500, color: '#7c5cff', emoji: '🛡️' },
    { rank: 'Junior Hacker', minScore: 200, color: '#ffaa00', emoji: '💻' },
    { rank: 'Script Kiddie', minScore: 0, color: '#888888', emoji: '📝' },
];

export function getRank(score: number): RankInfo {
    for (const rankInfo of RANKS) {
        if (score >= rankInfo.minScore) {
            return rankInfo;
        }
    }
    return RANKS[RANKS.length - 1];
}

/**
 * Get current difficulty based on elapsed time
 */
export function getDifficulty(elapsedMs: number): Difficulty {
    const seconds = elapsedMs / 1000;
    if (seconds < 20) return 'slow';
    if (seconds < 40) return 'medium';
    if (seconds < 60) return 'fast';
    return 'insane';
}

/**
 * Get fall speed (pixels per second) based on difficulty
 */
export function getFallSpeed(difficulty: Difficulty): number {
    switch (difficulty) {
        case 'slow': return 40;
        case 'medium': return 65;
        case 'fast': return 90;
        case 'insane': return 120;
        default: return 40;
    }
}

/**
 * Get spawn interval (ms) based on difficulty
 */
export function getSpawnInterval(difficulty: Difficulty): number {
    switch (difficulty) {
        case 'slow': return 2500;
        case 'medium': return 1800;
        case 'fast': return 1200;
        case 'insane': return 800;
        default: return 2500;
    }
}
