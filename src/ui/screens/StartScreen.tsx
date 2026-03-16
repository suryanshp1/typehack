import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../game/state/gameStore';
import GlitchText from '../components/GlitchText';
import MatrixRain from '../components/MatrixRain';
import Leaderboard from '../components/Leaderboard';
import { playStartSound, startBackgroundMusic, stopBackgroundMusic } from '../../game/engine/soundManager';

export default function StartScreen() {
    const startGame = useGameStore((s) => s.startGame);
    const isMuted = useGameStore((s) => s.isMuted);
    const toggleMute = useGameStore((s) => s.toggleMute);
    const setPlayerName = useGameStore((s) => s.setPlayerName);
    const [showLeaderboard, setShowLeaderboard] = useState(false);
    const [alias, setAlias] = useState('');

    // Handle background music
    useEffect(() => {
        const initAudio = () => {
            if (!isMuted) {
                startBackgroundMusic(isMuted);
            }
        };

        // Try to start immediately (might be blocked by browser)
        initAudio();

        // Also start on any user interaction if it was blocked
        window.addEventListener('click', initAudio);
        window.addEventListener('keydown', initAudio);

        return () => {
            window.removeEventListener('click', initAudio);
            window.removeEventListener('keydown', initAudio);
            stopBackgroundMusic();
        };
    }, [isMuted]);

    const handleStart = () => {
        setPlayerName(alias.trim() || 'ANON');
        if (!isMuted) {
            playStartSound();
        }
        stopBackgroundMusic();
        startGame();
    };

    return (
        <div className="relative h-full w-full flex flex-col items-center justify-center overflow-hidden">
            <MatrixRain />

            {/* Mute Toggle */}
            <div className="absolute top-4 right-4 z-50">
                <button
                    onClick={toggleMute}
                    className="text-xl p-2 hover:opacity-80 transition-opacity flex items-center justify-center bg-[var(--color-bg)]/50 backdrop-blur rounded-full border border-[var(--color-neon)]/30"
                    title={isMuted ? 'Unmute' : 'Mute'}
                >
                    {isMuted ? '🔇' : '🔊'}
                </button>
            </div>

            <div className="relative z-10 flex flex-col items-center gap-8 px-4">
                {/* Title */}
                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="text-center"
                >
                    <GlitchText
                        text="TYPEHACK"
                        className="text-5xl md:text-7xl lg:text-8xl font-extrabold neon-text tracking-widest"
                    />
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="mt-4"
                    >
                        <p className="text-[var(--color-text-dim)] text-sm md:text-base tracking-wider">
                            {'> '}
                            <span className="text-[var(--color-accent)]">Can you hack the system?</span>
                        </p>
                    </motion.div>
                </motion.div>

                {/* Version tag */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="flex items-center gap-3"
                >
                    <span className="text-[10px] text-[var(--color-text-muted)] border border-[var(--color-text-muted)]/30 px-2 py-0.5 rounded">
                        v1.0
                    </span>
                    <span className="text-[10px] text-[var(--color-text-muted)]">
                        CYBERPUNK TYPING SPEED GAME
                    </span>
                </motion.div>

                {/* Alias Input */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75 }}
                    className="flex flex-col items-center gap-2 mt-2 mb-2 w-full max-w-[200px]"
                >
                    <label htmlFor="alias" className="text-[10px] text-[var(--color-accent)] uppercase tracking-widest">
                        Enter Hacker Alias
                    </label>
                    <input
                        id="alias"
                        type="text"
                        maxLength={10}
                        value={alias}
                        onChange={(e) => setAlias(e.target.value.toUpperCase())}
                        onKeyDown={(e) => e.key === 'Enter' && handleStart()}
                        placeholder="ANON"
                        className="w-full bg-transparent border-b-2 border-[var(--color-neon)]/30 text-center text-[var(--color-neon)] text-xl font-bold tracking-widest outline-none focus:border-[var(--color-neon)] transition-colors pb-1 placeholder-[var(--color-neon)]/20 uppercase"
                        autoComplete="off"
                        spellCheck="false"
                    />
                </motion.div>

                {/* Start Button */}
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                    whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(0, 255, 159, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleStart}
                    className="
            px-12 py-4 rounded-lg text-lg font-bold uppercase tracking-[0.3em]
            bg-transparent text-[var(--color-neon)] cursor-pointer
            border-2 border-[var(--color-neon)]
            transition-all duration-300
            hover:bg-[var(--color-neon)]/10
          "
                    style={{
                        boxShadow: '0 0 15px rgba(0, 255, 159, 0.2), inset 0 0 15px rgba(0, 255, 159, 0.05)',
                    }}
                >
                    [ START ]
                </motion.button>

                {/* Leaderboard toggle */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    onClick={() => setShowLeaderboard((v) => !v)}
                    className="text-[var(--color-text-dim)] text-sm hover:text-[var(--color-accent)] transition-colors tracking-wider"
                >
                    {showLeaderboard ? '[ Hide Leaderboard ]' : '[ Leaderboard ]'}
                </motion.button>

                {/* Leaderboard */}
                {showLeaderboard && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="w-full max-w-md overflow-hidden"
                    >
                        <Leaderboard onClose={() => setShowLeaderboard(false)} />
                    </motion.div>
                )}

                {/* Instructions */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="text-center text-[var(--color-text-muted)] text-xs space-y-1 max-w-sm"
                >
                    <p>Type the falling commands before they reach the terminal.</p>
                    <p>Press <span className="text-[var(--color-text-dim)]">ENTER</span> or <span className="text-[var(--color-text-dim)]">SPACE</span> to submit.</p>
                </motion.div>
            </div>
        </div>
    );
}
