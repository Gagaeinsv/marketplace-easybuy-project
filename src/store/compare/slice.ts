import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const STORAGE_KEY = 'easybuy_compare';
export const DEFAULT_COMPARE_IDS: string[] = ['1', '2', '3'];

export interface CompareState {
  compareIds: string[];
}

function loadInitialCompareIds(): string[] {
  if (typeof window === 'undefined') {
    return [...DEFAULT_COMPARE_IDS];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_COMPARE_IDS));
      return [...DEFAULT_COMPARE_IDS];
    }

    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map((item) => String(item));
    }
  } catch {
    // Fallback to demo items if localStorage is unavailable or malformed
  }

  return [...DEFAULT_COMPARE_IDS];
}

function persistCompareIds(compareIds: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const initialState: CompareState = {
  compareIds: loadInitialCompareIds(),
};

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    toggleCompare: (state, action: PayloadAction<string>) => {
      const id = String(action.payload);
      if (state.compareIds.includes(id)) {
        state.compareIds = state.compareIds.filter((itemId) => itemId !== id);
      } else {
        state.compareIds.push(id);
      }
      persistCompareIds(state.compareIds);
    },
    removeFromCompare: (state, action: PayloadAction<string>) => {
      const id = String(action.payload);
      state.compareIds = state.compareIds.filter((itemId) => itemId !== id);
      persistCompareIds(state.compareIds);
    },
    clearCompare: (state) => {
      state.compareIds = [];
      persistCompareIds(state.compareIds);
    },
    addSampleCompareItems: (state) => {
      state.compareIds = [...DEFAULT_COMPARE_IDS];
      persistCompareIds(state.compareIds);
    },
  },
});

export const {
  toggleCompare,
  removeFromCompare,
  clearCompare,
  addSampleCompareItems,
} = compareSlice.actions;

export const selectCompareIds = (state: { compare: CompareState }): string[] =>
  state.compare.compareIds;

export default compareSlice.reducer;
