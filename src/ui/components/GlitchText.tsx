import { motion } from 'framer-motion';

interface GlitchTextProps {
    text: string;
    className?: string;
}

export default function GlitchText({ text, className = '' }: GlitchTextProps) {
    return (
        <motion.div
            className={`relative inline-block ${className}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            {/* Main text */}
            <span className="relative z-10">{text}</span>

            {/* Glitch layers */}
            <span
                className="absolute top-0 left-0 z-0 opacity-70"
                style={{
                    color: '#ff4d4f',
                    clipPath: 'inset(10% 0 60% 0)',
                    animation: 'glitch 2s infinite linear alternate-reverse',
                    transform: 'translate(-2px, 0)',
                }}
            >
                {text}
            </span>
            <span
                className="absolute top-0 left-0 z-0 opacity-70"
                style={{
                    color: '#7c5cff',
                    clipPath: 'inset(50% 0 20% 0)',
                    animation: 'glitch 2.5s infinite linear alternate-reverse',
                    transform: 'translate(2px, 0)',
                }}
            >
                {text}
            </span>
        </motion.div>
    );
}
