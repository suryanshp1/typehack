import { useEffect, useRef } from 'react';

/**
 * Canvas-based Matrix rain background effect.
 * Runs at reduced frame rate (~20fps) to save CPU.
 */
export default function MatrixRain() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;
        let lastTime = 0;
        const FPS_INTERVAL = 1000 / 20; // ~20fps

        const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>/{}[]();:=+-*&^%$#@!';
        const charArray = chars.split('');

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resize();
        window.addEventListener('resize', resize);

        const fontSize = 14;
        let columns = Math.floor(canvas.width / fontSize);
        let drops: number[] = new Array(columns).fill(0).map(() => Math.random() * -100);

        const draw = (timestamp: number) => {
            animationId = requestAnimationFrame(draw);

            const elapsed = timestamp - lastTime;
            if (elapsed < FPS_INTERVAL) return;
            lastTime = timestamp - (elapsed % FPS_INTERVAL);

            // Recalculate columns on resize
            const newColumns = Math.floor(canvas.width / fontSize);
            if (newColumns !== columns) {
                columns = newColumns;
                drops = new Array(columns).fill(0).map(() => Math.random() * -100);
            }

            // Semi-transparent black to create trail effect
            ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = 'rgba(0, 255, 159, 0.15)';
            ctx.font = `${fontSize}px monospace`;

            for (let i = 0; i < drops.length; i++) {
                const char = charArray[Math.floor(Math.random() * charArray.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;

                ctx.fillText(char, x, y);

                if (y > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };

        animationId = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-0 opacity-40"
            style={{ pointerEvents: 'none' }}
        />
    );
}
