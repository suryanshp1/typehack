import { useRef, useEffect } from 'react';
import { useGameStore } from '../../game/state/gameStore';
import { useGameLoop } from '../../game/hooks/useGameLoop';
import Word from '../../game/components/Word';
import TerminalInput from '../../game/components/TerminalInput';
import HUD from '../../game/components/HUD';
import ParticleExplosion from '../components/ParticleExplosion';

export default function GameScreen() {
    const containerRef = useRef<HTMLDivElement>(null);
    const words = useGameStore((s) => s.words);
    const currentInput = useGameStore((s) => s.currentInput);
    const showGlitch = useGameStore((s) => s.showGlitch);
    const destroyedWords = useGameStore((s) => s.destroyedWords);
    const setGameHeight = useGameStore((s) => s.setGameHeight);

    // Start the game loop
    useGameLoop();

    // Set game area height
    useEffect(() => {
        const updateHeight = () => {
            if (containerRef.current) {
                // Game area height = container height minus HUD and input area
                // Using visualViewport to ensure the keyboard doesn't accidentally shift the floor off-screen
                setGameHeight(containerRef.current.clientHeight - 120);
            }
        };

        // Delay slightly on mount to ensure flex layout has settled
        setTimeout(updateHeight, 50);
        window.addEventListener('resize', updateHeight);
        window.visualViewport?.addEventListener('resize', updateHeight);

        return () => {
            window.removeEventListener('resize', updateHeight);
            window.visualViewport?.removeEventListener('resize', updateHeight);
        };
    }, [setGameHeight]);

    return (
        <div
            className={`h-full w-full flex flex-col bg-[var(--color-bg)] relative overflow-hidden ${showGlitch ? 'animate-glitch-strong' : ''
                }`}
        >
            {/* Scanline overlay */}
            <div className="crt-overlay" />

            {/* HUD */}
            <div className="relative z-20 shrink-0 border-b border-[var(--color-neon)]/20 bg-[var(--color-bg)]/90 backdrop-blur-sm">
                <HUD />
            </div>

            {/* Game Area — falling words */}
            <div
                ref={containerRef}
                className="flex-1 relative overflow-hidden"
            >
                {/* Grid lines for cyberpunk feel */}
                <div
                    className="absolute inset-0 opacity-5"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(0, 255, 159, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 159, 0.3) 1px, transparent 1px)
            `,
                        backgroundSize: '50px 50px',
                    }}
                />

                {/* Terminal floor indicator */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-[2px]"
                    style={{
                        background: 'linear-gradient(90deg, transparent, var(--color-error), transparent)',
                        boxShadow: '0 0 10px var(--color-error), 0 0 20px var(--color-error)',
                    }}
                />

                {/* Active words */}
                {words.map((word) => (
                    <Word
                        key={word.id}
                        id={word.id}
                        text={word.text}
                        x={word.x}
                        y={word.y}
                        currentInput={currentInput}
                    />
                ))}

                {/* Particle explosions */}
                {destroyedWords.map((word) => (
                    <ParticleExplosion
                        key={word.id}
                        id={word.id}
                        x={word.x}
                        y={word.y}
                    />
                ))}
            </div>

            {/* Terminal Input */}
            <div className="relative z-20 shrink-0 py-3 px-4 border-t border-[var(--color-neon)]/20 bg-[var(--color-bg)]/90 backdrop-blur-sm">
                <TerminalInput />
            </div>
        </div>
    );
}
