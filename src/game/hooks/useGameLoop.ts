import { useEffect, useRef } from 'react';
import { useGameStore } from '../state/gameStore';

/**
 * Custom hook that runs the game loop using requestAnimationFrame.
 * Updates word positions at ~60fps with delta time for smooth movement.
 */
export function useGameLoop() {
    const frameRef = useRef<number>(0);
    const lastTimeRef = useRef<number>(0);
    const screen = useGameStore((s) => s.screen);
    const tick = useGameStore((s) => s.tick);

    useEffect(() => {
        if (screen !== 'playing') {
            if (frameRef.current) {
                cancelAnimationFrame(frameRef.current);
            }
            return;
        }

        lastTimeRef.current = performance.now();

        const loop = (currentTime: number) => {
            const deltaMs = currentTime - lastTimeRef.current;
            lastTimeRef.current = currentTime;

            // Cap delta to prevent huge jumps (e.g. tab switch)
            const cappedDelta = Math.min(deltaMs, 100);
            tick(cappedDelta);

            frameRef.current = requestAnimationFrame(loop);
        };

        frameRef.current = requestAnimationFrame(loop);

        return () => {
            if (frameRef.current) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, [screen, tick]);
}
