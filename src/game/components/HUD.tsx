import React from 'react';
import { useGameStore } from '../state/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

const HUD = React.memo(() => {
    const score = useGameStore((s) => s.score);
    const wpm = useGameStore((s) => s.wpm);
    const accuracy = useGameStore((s) => s.accuracy);
    const missedCount = useGameStore((s) => s.missedCount);
    const difficulty = useGameStore((s) => s.difficulty);
    const isMuted = useGameStore((s) => s.isMuted);
    const toggleMute = useGameStore((s) => s.toggleMute);
    const quitGame = useGameStore((s) => s.quitGame);

    const difficultyColors: Record<string, string> = {
        slow: '#00ff9f',
        medium: '#ffaa00',
        fast: '#ff6b35',
        insane: '#ff4d4f',
    };

    return (
        <div className="flex items-center justify-between gap-1 sm:gap-3 px-2 sm:px-4 py-2 sm:py-3">
            {/* Score */}
            <div className="flex flex-col items-center min-w-0">
                <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Score
                </span>
                <AnimatePresence mode="wait">
                    <motion.span
                        key={score}
                        initial={{ scale: 1.3, color: '#00ff9f' }}
                        animate={{ scale: 1, color: '#e6e6e6' }}
                        className="text-base sm:text-xl font-bold"
                    >
                        {score}
                    </motion.span>
                </AnimatePresence>
            </div>

            {/* WPM */}
            <div className="flex flex-col items-center min-w-0">
                <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    WPM
                </span>
                <span className="text-base sm:text-xl font-bold text-[var(--color-neon)]">{wpm}</span>
            </div>

            {/* Accuracy */}
            <div className="flex flex-col items-center min-w-0">
                <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Acc
                </span>
                <span className="text-base sm:text-xl font-bold text-[var(--color-accent)]">{accuracy}%</span>
            </div>

            {/* Difficulty */}
            <div className="flex flex-col items-center min-w-0">
                <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Level
                </span>
                <span
                    className="text-xs sm:text-sm font-bold uppercase tracking-wider"
                    style={{ color: difficultyColors[difficulty] || '#e6e6e6' }}
                >
                    {difficulty}
                </span>
            </div>

            {/* Missed */}
            <div className="flex flex-col items-center min-w-0">
                <span className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Miss
                </span>
                <div className="flex gap-0.5 sm:gap-1">
                    {[...Array(5)].map((_, i) => (
                        <span
                            key={i}
                            className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-colors duration-200"
                            style={{
                                backgroundColor: i < missedCount ? '#ff4d4f' : '#333',
                                boxShadow: i < missedCount ? '0 0 6px #ff4d4f' : 'none',
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1 sm:gap-2">
                <button
                    onClick={quitGame}
                    className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-error)] border border-[var(--color-error)]/30 px-2 py-1 rounded hover:bg-[var(--color-error)]/10 transition-colors"
                    title="Abort Game"
                >
                    [ ESC ]
                </button>

                {/* Mute toggle */}
                <button
                    onClick={toggleMute}
                    className="text-base sm:text-lg p-1 hover:opacity-80 transition-opacity min-w-[28px] min-h-[28px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center"
                    title={isMuted ? 'Unmute' : 'Mute'}
                >
                    {isMuted ? '🔇' : '🔊'}
                </button>
            </div>
        </div>
    );
});

export default HUD;
