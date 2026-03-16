import { motion } from 'framer-motion';

interface WordProps {
    id: string;
    text: string;
    x: number;
    y: number;
    currentInput: string;
}

export default function Word({ text, x, y, currentInput }: WordProps) {
    // Check if current input partially matches this word
    const lowerInput = currentInput.toLowerCase();
    const lowerText = text.toLowerCase();
    const isPartialMatch = lowerInput.length > 0 && lowerText.startsWith(lowerInput);

    // Clamp X to prevent edge overflow — keep 10-90% on mobile
    const clampedX = Math.max(10, Math.min(90, x));

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute select-none pointer-events-none"
            style={{
                left: `${clampedX}%`,
                top: `${y}px`,
                transform: 'translateX(-50%)',
            }}
        >
            <span
                className="text-sm sm:text-lg md:text-xl font-bold tracking-wider whitespace-nowrap"
                style={{
                    textShadow: isPartialMatch
                        ? '0 0 10px #00ff9f, 0 0 20px #00ff9f, 0 0 30px #00ff9f'
                        : '0 0 8px rgba(0, 255, 159, 0.5)',
                }}
            >
                {text.split('').map((char, i) => (
                    <span
                        key={i}
                        style={{
                            color: isPartialMatch && i < lowerInput.length ? '#00ff9f' : '#e6e6e6',
                            textShadow:
                                isPartialMatch && i < lowerInput.length
                                    ? '0 0 12px #00ff9f, 0 0 24px #00ff9f'
                                    : '0 0 4px rgba(230, 230, 230, 0.3)',
                        }}
                    >
                        {char}
                    </span>
                ))}
            </span>
        </motion.div>
    );
}
