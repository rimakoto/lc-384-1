export interface PianoKeyData {
  note: string;
  frequency: number;
  isBlack: boolean;
  index: number;
  whiteIndex: number;
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const START_NOTE = 'A0';
const START_OCTAVE = 0;
const START_INDEX = NOTE_NAMES.indexOf('A');
const TOTAL_KEYS = 88;

function noteToFrequency(noteIndex: number): number {
  const a4Index = NOTE_NAMES.indexOf('A') + 4 * 12 - START_INDEX;
  const semitonesFromA4 = noteIndex - a4Index;
  return 440 * Math.pow(2, semitonesFromA4 / 12);
}

export function generatePianoKeys(): PianoKeyData[] {
  const keys: PianoKeyData[] = [];
  let whiteIndex = 0;

  for (let i = 0; i < TOTAL_KEYS; i++) {
    const noteIdx = (START_INDEX + i) % 12;
    const octave = Math.floor((START_INDEX + i) / 12);
    const noteName = NOTE_NAMES[noteIdx];
    const isBlack = noteName.includes('#');

    keys.push({
      note: `${noteName}${octave}`,
      frequency: noteToFrequency(i),
      isBlack,
      index: i,
      whiteIndex: isBlack ? -1 : whiteIndex,
    });

    if (!isBlack) whiteIndex++;
  }

  return keys;
}

export const PIANO_KEYS = generatePianoKeys();
export const WHITE_KEYS = PIANO_KEYS.filter((k) => !k.isBlack);
export const BLACK_KEYS = PIANO_KEYS.filter((k) => k.isBlack);

export const WHITE_KEY_WIDTH = 0.06;
export const WHITE_KEY_GAP = 0.004;
export const WHITE_KEY_HEIGHT = 0.02;
export const WHITE_KEY_DEPTH = 0.32;
export const BLACK_KEY_WIDTH = 0.036;
export const BLACK_KEY_HEIGHT = 0.038;
export const BLACK_KEY_DEPTH = 0.18;
export const BLACK_KEY_Z_OFFSET = -0.055;

export function getWhiteKeyX(whiteIdx: number): number {
  const pitch = WHITE_KEY_WIDTH + WHITE_KEY_GAP;
  return (whiteIdx - (WHITE_KEYS.length - 1) / 2) * pitch;
}

export function getBlackKeyX(whiteIdx: number): number {
  return getWhiteKeyX(whiteIdx) + (WHITE_KEY_WIDTH + WHITE_KEY_GAP) / 2;
}
