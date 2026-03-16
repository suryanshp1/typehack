import React, { useRef, useEffect, useCallback } from 'react';
import { useGameStore } from '../state/gameStore';
import { playCorrectSound, playErrorSound, playTypeSound, playWrongInputSound } from '../engine/soundManager';

const TerminalInput = React.memo(() => {
    const inputRef = useRef<HTMLInputElement>(null);
    const currentInput = useGameStore((s) => s.currentInput);
    const setCurrentInput = useGameStore((s) => s.setCurrentInput);
    const tryMatchWord = useGameStore((s) => s.tryMatchWord);
    const triggerGlitch = useGameStore((s) => s.triggerGlitch);
    const quitGame = useGameStore((s) => s.quitGame);
    const isMuted = useGameStore((s) => s.isMuted);
    const screen = useGameStore((s) => s.screen);

    // Auto-focus input when game is playing
    useEffect(() => {
        if (screen === 'playing' && inputRef.current) {
            inputRef.current.focus();
        }
    }, [screen]);

    // Keep focus on input
    const handleContainerClick = useCallback(() => {
        inputRef.current?.focus();
    }, []);

    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            setCurrentInput(value);

            if (!isMuted && value.length > currentInput.length) {
                // Check if the current value is a valid prefix of any active word
                const lowerValue = value.toLowerCase();
                const currentWords = useGameStore.getState().words;
                const isValidPrefix = currentWords.some(w => w.text.toLowerCase().startsWith(lowerValue));

                if (isValidPrefix) {
                    playTypeSound();
                } else {
                    playWrongInputSound();
                    triggerGlitch(); // Add a quick glitch if they typed a fully invalid character!
                }
            }
        },
        [setCurrentInput, isMuted, currentInput.length, triggerGlitch]
    );

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Escape') {
                quitGame();
                return;
            }

            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const matchedId = tryMatchWord();
                if (matchedId) {
                    if (!isMuted) playCorrectSound();
                } else if (currentInput.trim().length > 0) {
                    if (!isMuted) playErrorSound();
                    triggerGlitch();
                }
            }
        },
        [tryMatchWord, triggerGlitch, isMuted, currentInput, quitGame]
    );

    return (
        <div
            onClick={handleContainerClick}
            className="relative w-full max-w-2xl mx-auto cursor-text"
        >
            {/* Terminal prompt */}
            <div className="flex items-center gap-2 px-4 py-3 rounded-lg border border-[var(--color-neon)]/30 bg-[var(--color-bg)]/80 backdrop-blur-sm"
                style={{
                    boxShadow: '0 0 15px rgba(0, 255, 159, 0.1), inset 0 0 15px rgba(0, 255, 159, 0.05)',
                }}
            >
                <span className="text-[var(--color-neon)] text-xl font-bold select-none animate-pulse-neon">
                    &gt;
                </span>
                <input
                    ref={inputRef}
                    type="text"
                    value={currentInput}
                    onChange={handleChange}
                    onKeyDown={handleKeyDown}
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="flex-1 bg-transparent outline-none text-[var(--color-text)] text-lg tracking-wider placeholder-[var(--color-text-muted)] caret-[var(--color-neon)]"
                    placeholder="type command..."
                />
                <span className="text-[var(--color-text-muted)] text-xs hidden sm:block">
                    ENTER ↵
                </span>
            </div>
        </div>
    );
});

export default TerminalInput;
