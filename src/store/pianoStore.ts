import { create } from 'zustand';

interface PianoState {
  pressedNotes: Set<string>;
  markersVisible: boolean;
  markerMap: Record<string, string>;
  pressNote: (note: string) => void;
  releaseNote: (note: string) => void;
  toggleMarkers: () => void;
  isNotePressed: (note: string) => boolean;
}

const DEFAULT_MARKERS: Record<string, string> = {
  C4: '#ef4444',
  E4: '#facc15',
  G4: '#3b82f6',
  C5: '#22c55e',
  F4: '#a855f7',
};

export const usePianoStore = create<PianoState>((set, get) => ({
  pressedNotes: new Set(),
  markersVisible: true,
  markerMap: DEFAULT_MARKERS,

  pressNote: (note: string) => {
    set((state) => {
      const next = new Set(state.pressedNotes);
      next.add(note);
      return { pressedNotes: next };
    });
  },

  releaseNote: (note: string) => {
    set((state) => {
      const next = new Set(state.pressedNotes);
      next.delete(note);
      return { pressedNotes: next };
    });
  },

  toggleMarkers: () => {
    set((state) => ({ markersVisible: !state.markersVisible }));
  },

  isNotePressed: (note: string) => {
    return get().pressedNotes.has(note);
  },
}));
