import { motion, AnimatePresence } from 'framer-motion';

interface ParticleExplosionProps {
    x: number;
    y: number;
    id: string;
}

export default function ParticleExplosion({ x, y }: ParticleExplosionProps) {
    const particles = Array.from({ length: 12 }, (_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const distance = 30 + Math.random() * 40;
        return {
            id: i,
            dx: Math.cos(angle) * distance,
            dy: Math.sin(angle) * distance,
            size: 2 + Math.random() * 4,
            delay: Math.random() * 0.05,
        };
    });

    return (
        <AnimatePresence>
            <div
                className="absolute pointer-events-none z-30"
                style={{
                    left: `${x}%`,
                    top: `${y}px`,
                    transform: 'translateX(-50%)',
                }}
            >
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        initial={{
                            x: 0,
                            y: 0,
                            opacity: 1,
                            scale: 1,
                        }}
                        animate={{
                            x: p.dx,
                            y: p.dy,
                            opacity: 0,
                            scale: 0,
                        }}
                        transition={{
                            duration: 0.5,
                            delay: p.delay,
                            ease: 'easeOut',
                        }}
                        className="absolute rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            backgroundColor: Math.random() > 0.5 ? '#00ff9f' : '#7c5cff',
                            boxShadow: `0 0 6px ${Math.random() > 0.5 ? '#00ff9f' : '#7c5cff'}`,
                        }}
                    />
                ))}

                {/* Flash circle */}
                <motion.div
                    initial={{ scale: 0, opacity: 0.8 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute w-8 h-8 rounded-full -translate-x-1/2 -translate-y-1/2"
                    style={{
                        background: 'radial-gradient(circle, rgba(0,255,159,0.5) 0%, transparent 70%)',
                    }}
                />
            </div>
        </AnimatePresence>
    );
}
