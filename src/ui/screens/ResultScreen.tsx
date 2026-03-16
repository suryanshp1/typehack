import { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../game/state/gameStore';
import GlitchText from '../components/GlitchText';
import Leaderboard from '../components/Leaderboard';

export default function ResultScreen() {
    const score = useGameStore((s) => s.score);
    const wpm = useGameStore((s) => s.wpm);
    const accuracy = useGameStore((s) => s.accuracy);
    const rank = useGameStore((s) => s.rank);
    const startGame = useGameStore((s) => s.startGame);
    const setScreen = useGameStore((s) => s.setScreen);

    const isGoodScore = score >= 500;

    const handleShare = useCallback(() => {
        const text = `🎮 I scored ${score} in TypeHack!\n⌨️ ${wpm} WPM | 🎯 ${accuracy}% accuracy\n🏆 Rank: ${rank.emoji} ${rank.rank}\n\nCan you beat me?\nhttps://surajpandey.github.io/typehack`;

        if (navigator.share) {
            navigator.share({ text }).catch(() => {
                navigator.clipboard.writeText(text);
            });
        } else {
            navigator.clipboard.writeText(text);
        }
    }, [score, wpm, accuracy, rank]);

    return (
        <div className="h-full w-full flex flex-col items-center justify-center overflow-auto py-6 sm:py-8 px-3 sm:px-4">
            <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6 max-w-lg w-full">
                {/* Header */}
                <motion.div
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <GlitchText
                        text={isGoodScore ? 'ACCESS GRANTED' : 'ACCESS DENIED'}
                        className={`text-2xl sm:text-3xl md:text-5xl font-extrabold tracking-widest ${isGoodScore ? 'neon-text' : 'text-[var(--color-error)]'
                            }`}
                    />
                </motion.div>

                {/* Score Card */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                    className="w-full rounded-xl p-4 sm:p-6 border border-[var(--color-neon)]/20 bg-[var(--color-bg-card)]"
                    style={{
                        boxShadow: '0 0 30px rgba(0, 255, 159, 0.05), inset 0 0 30px rgba(0, 255, 159, 0.02)',
                    }}
                >
                    {/* Rank */}
                    <div className="text-center mb-4 sm:mb-6">
                        <span className="text-3xl sm:text-4xl mb-2 block">{rank.emoji}</span>
                        <span
                            className="text-xl sm:text-2xl font-bold uppercase tracking-widest"
                            style={{
                                color: rank.color,
                                textShadow: `0 0 10px ${rank.color}`,
                            }}
                        >
                            {rank.rank}
                        </span>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-2">
                        <div className="text-center">
                            <div className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)] mb-1">
                                Score
                            </div>
                            <div className="text-xl sm:text-2xl font-bold text-[var(--color-neon)]">{score}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)] mb-1">
                                WPM
                            </div>
                            <div className="text-xl sm:text-2xl font-bold text-[var(--color-accent)]">{wpm}</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-dim)] mb-1">
                                Accuracy
                            </div>
                            <div className="text-xl sm:text-2xl font-bold text-[var(--color-text)]">{accuracy}%</div>
                        </div>
                    </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full"
                >
                    <button
                        onClick={startGame}
                        className="
              flex-1 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-bold uppercase tracking-widest
              bg-transparent text-[var(--color-neon)] cursor-pointer
              border-2 border-[var(--color-neon)]
              transition-all duration-300
              hover:bg-[var(--color-neon)]/10 hover:shadow-[0_0_20px_rgba(0,255,159,0.3)]
              active:scale-95
            "
                    >
                        [ Play Again ]
                    </button>
                    <button
                        onClick={handleShare}
                        className="
              flex-1 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-bold uppercase tracking-widest
              bg-transparent text-[var(--color-accent)] cursor-pointer
              border-2 border-[var(--color-accent)]
              transition-all duration-300
              hover:bg-[var(--color-accent)]/10 hover:shadow-[0_0_20px_rgba(124,92,255,0.3)]
              active:scale-95
            "
                    >
                        [ Share Score ]
                    </button>
                </motion.div>

                {/* Back to Menu */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    onClick={() => setScreen('start')}
                    className="text-[var(--color-text-dim)] text-xs sm:text-sm hover:text-[var(--color-text)] transition-colors tracking-wider"
                >
                    [ Main Menu ]
                </motion.button>

                {/* Leaderboard */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="w-full mt-2 sm:mt-4"
                >
                    <Leaderboard highlightScore={score} />
                </motion.div>
            </div>
        </div>
    );
}
