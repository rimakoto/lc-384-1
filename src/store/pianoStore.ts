import { create } from 'zustand';

interface PianoState {
  pressedNotes: Set<string>;
  markersVisible: boolean;
  markerMap: Record<string, string>;
  markerEditMode: boolean;
  selectedColor: string;
  pressNote: (note: string) => void;
  releaseNote: (note: string) => void;
  toggleMarkers: () => void;
  isNotePressed: (note: string) => boolean;
  toggleMarkerEditMode: () => void;
  setSelectedColor: (color: string) => void;
  toggleMarker: (note: string) => void;
  removeMarker: (note: string) => void;
  addMarker: (note: string, color: string) => void;
}

const DEFAULT_MARKERS: Record<string, string> = {
  C4: '#ef4444',
  E4: '#facc15',
  G4: '#3b82f6',
  C5: '#22c55e',
  F4: '#a855f7',
};

export const MARKER_COLORS = [
  '#ef4444',
  '#f97316',
  '#facc15',
  '#22c55e',
  '#3b82f6',
  '#a855f7',
  '#ec4899',
  '#ffffff',
];

export const usePianoStore = create<PianoState>((set, get) => ({
  pressedNotes: new Set(),
  markersVisible: true,
  markerMap: DEFAULT_MARKERS,
  markerEditMode: false,
  selectedColor: '#ef4444',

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

  toggleMarkerEditMode: () => {
    set((state) => ({ markerEditMode: !state.markerEditMode }));
  },

  setSelectedColor: (color: string) => {
    set({ selectedColor: color });
  },

  toggleMarker: (note: string) => {
    set((state) => {
      const next = { ...state.markerMap };
      if (next[note]) {
        delete next[note];
      } else {
        next[note] = state.selectedColor;
      }
      return { markerMap: next };
    });
  },

  addMarker: (note: string, color: string) => {
    set((state) => ({
      markerMap: { ...state.markerMap, [note]: color },
    }));
  },

  removeMarker: (note: string) => {
    set((state) => {
      const next = { ...state.markerMap };
      delete next[note];
      return { markerMap: next };
    });
  },
}));
