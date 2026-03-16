import { useGameStore } from '../state/gameStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function HUD() {
    const score = useGameStore((s) => s.score);
    const wpm = useGameStore((s) => s.wpm);
    const accuracy = useGameStore((s) => s.accuracy);
    const missedCount = useGameStore((s) => s.missedCount);
    const difficulty = useGameStore((s) => s.difficulty);
    const isMuted = useGameStore((s) => s.isMuted);
    const toggleMute = useGameStore((s) => s.toggleMute);

    const difficultyColors: Record<string, string> = {
        slow: '#00ff9f',
        medium: '#ffaa00',
        fast: '#ff6b35',
        insane: '#ff4d4f',
    };

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            {/* Score */}
            <div className="flex flex-col items-center min-w-[70px]">
                <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Score
                </span>
                <AnimatePresence mode="wait">
                    <motion.span
                        key={score}
                        initial={{ scale: 1.3, color: '#00ff9f' }}
                        animate={{ scale: 1, color: '#e6e6e6' }}
                        className="text-xl font-bold"
                    >
                        {score}
                    </motion.span>
                </AnimatePresence>
            </div>

            {/* WPM */}
            <div className="flex flex-col items-center min-w-[60px]">
                <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    WPM
                </span>
                <span className="text-xl font-bold text-[var(--color-neon)]">{wpm}</span>
            </div>

            {/* Accuracy */}
            <div className="flex flex-col items-center min-w-[60px]">
                <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Accuracy
                </span>
                <span className="text-xl font-bold text-[var(--color-accent)]">{accuracy}%</span>
            </div>

            {/* Difficulty */}
            <div className="flex flex-col items-center min-w-[60px]">
                <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Level
                </span>
                <span
                    className="text-sm font-bold uppercase tracking-wider"
                    style={{ color: difficultyColors[difficulty] || '#e6e6e6' }}
                >
                    {difficulty}
                </span>
            </div>

            {/* Missed */}
            <div className="flex flex-col items-center min-w-[60px]">
                <span className="text-[10px] uppercase tracking-widest text-[var(--color-text-dim)]">
                    Missed
                </span>
                <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                        <span
                            key={i}
                            className="w-2.5 h-2.5 rounded-full transition-colors duration-200"
                            style={{
                                backgroundColor: i < missedCount ? '#ff4d4f' : '#333',
                                boxShadow: i < missedCount ? '0 0 6px #ff4d4f' : 'none',
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Mute toggle */}
            <button
                onClick={toggleMute}
                className="text-lg p-1 hover:opacity-80 transition-opacity"
                title={isMuted ? 'Unmute' : 'Mute'}
            >
                {isMuted ? '🔇' : '🔊'}
            </button>
        </div>
    );
}
