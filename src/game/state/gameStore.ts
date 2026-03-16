import { create } from 'zustand';
import type { GameState } from './types';
import { createUISlice } from './uiSlice';
import { createScoreSlice } from './scoreSlice';
import { createEngineSlice } from './engineSlice';

export const useGameStore = create<GameState>()((...a) => ({
    ...createUISlice(...a),
    ...createScoreSlice(...a),
    ...createEngineSlice(...a),
}));

// Re-export types so existing imports don't break
export * from './types';
