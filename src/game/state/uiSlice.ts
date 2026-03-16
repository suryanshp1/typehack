import type { StateCreator } from 'zustand';
import type { GameState, UISlice } from './types';

export const createUISlice: StateCreator<GameState, [], [], UISlice> = (set) => ({
    screen: 'start',
    playerName: 'ANON',
    isMuted: false,
    showGlitch: false,

    setScreen: (screen) => set({ screen }),

    setPlayerName: (name) => set({ playerName: name.toUpperCase() }),

    toggleMute: () => set((s) => ({ isMuted: !s.isMuted })),

    triggerGlitch: () => {
        set({ showGlitch: true });
        setTimeout(() => set({ showGlitch: false }), 300);
    },
});
