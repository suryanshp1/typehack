import { AnimatePresence, motion } from 'framer-motion';
import { useGameStore } from './game/state/gameStore';
import StartScreen from './ui/screens/StartScreen';
import GameScreen from './ui/screens/GameScreen';
import ResultScreen from './ui/screens/ResultScreen';

export default function App() {
  const screen = useGameStore((s) => s.screen);

  return (
    <div className="h-[100dvh] w-screen bg-[var(--color-bg)] overflow-hidden">
      <AnimatePresence mode="wait">
        {screen === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            <StartScreen />
          </motion.div>
        )}

        {screen === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="h-full w-full"
          >
            <GameScreen />
          </motion.div>
        )}

        {screen === 'gameover' && (
          <motion.div
            key="gameover"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full"
          >
            <ResultScreen />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
