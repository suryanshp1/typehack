import { useGameStore } from '../../game/state/gameStore';

interface LeaderboardProps {
    onClose?: () => void;
    highlightScore?: number;
}

export default function Leaderboard({ onClose, highlightScore }: LeaderboardProps) {
    const leaderboard = useGameStore((s) => s.leaderboard);
    const clearLeaderboard = useGameStore((s) => s.clearLeaderboard);

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm sm:text-lg font-bold text-[var(--color-neon)] tracking-wider uppercase">
                    ⌘ Leaderboard
                </h3>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="text-[var(--color-text-dim)] hover:text-[var(--color-text)] text-xs sm:text-sm transition-colors"
                    >
                        [ESC]
                    </button>
                )}
            </div>

            {leaderboard.length === 0 ? (
                <div className="text-center py-6 text-[var(--color-text-dim)]">
                    <p className="text-xs sm:text-sm">No records found.</p>
                    <p className="text-[10px] sm:text-xs mt-1">Play a game to establish your rank.</p>
                </div>
            ) : (
                <div className="space-y-1">
                    {/* Header */}
                    <div className="grid grid-cols-[1.2rem_1.2fr_1fr_2.5rem_2rem] sm:grid-cols-[2rem_6rem_1fr_3.5rem_3rem] gap-1 sm:gap-2 px-1 sm:px-3 py-1 text-[8px] sm:text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                        <span>#</span>
                        <span>Alias</span>
                        <span>Rank</span>
                        <span>Score</span>
                        <span>WPM</span>
                    </div>

                    {/* Entries */}
                    {leaderboard.map((entry, i) => {
                        const isHighlighted = highlightScore !== undefined && entry.score === highlightScore;
                        return (
                            <div
                                key={i}
                                className={`grid grid-cols-[1.2rem_1.2fr_1fr_2.5rem_2rem] sm:grid-cols-[2rem_6rem_1fr_3.5rem_3rem] gap-1 sm:gap-2 px-1 sm:px-3 py-1.5 sm:py-2 rounded text-[10px] sm:text-sm transition-colors ${isHighlighted
                                    ? 'bg-[var(--color-neon)]/10 border border-[var(--color-neon)]/30'
                                    : 'bg-[var(--color-bg-light)]/50 hover:bg-[var(--color-bg-light)]'
                                    }`}
                            >
                                <span className="text-[var(--color-text-dim)] font-bold">
                                    {i + 1}
                                </span>
                                <span className="font-bold truncate text-[var(--color-text)]">
                                    {entry.name || 'ANON'}
                                </span>
                                <span
                                    className="font-semibold truncate"
                                    style={{ color: isHighlighted ? '#00ff9f' : '#e6e6e6' }}
                                >
                                    {entry.rank}
                                </span>
                                <span className="text-[var(--color-neon)] font-bold">{entry.score}</span>
                                <span className="text-[var(--color-accent)]">{entry.wpm}</span>
                            </div>
                        );
                    })}

                    {/* Clear Button */}
                    <div className="pt-4 text-center">
                        <button
                            onClick={clearLeaderboard}
                            className="text-[10px] sm:text-xs text-[var(--color-error)] border border-[var(--color-error)]/30 px-3 py-1 rounded hover:bg-[var(--color-error)]/10 transition-colors uppercase tracking-widest"
                        >
                            [ Clear Records ]
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
