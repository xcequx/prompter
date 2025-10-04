import { create } from 'zustand';
import { createPromptSlice, PromptSlice } from './slices/promptSlice';
import { createProjectSlice, ProjectSlice } from './slices/projectSlice';
import { createUISlice, UISlice } from './slices/uiSlice';

type StoreState = PromptSlice & ProjectSlice & UISlice;

export const useStore = create<StoreState>((...a) => ({
  ...createPromptSlice(...a),
  ...createProjectSlice(...a),
  ...createUISlice(...a),
}));