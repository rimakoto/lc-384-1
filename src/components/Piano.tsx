import { useCallback, useMemo } from 'react';
import { PianoBody, KEYBOARD_FRONT_Z } from './PianoBody';
import { PianoKey } from './PianoKey';
import { Hammer } from './Hammer';
import { NoteMarkers } from './NoteMarkers';
import {
  PIANO_KEYS,
  WHITE_KEYS,
  BLACK_KEYS,
  getWhiteKeyX,
  getBlackKeyX,
  WHITE_KEY_DEPTH,
  type PianoKeyData,
} from '@/utils/pianoKeys';
import { usePianoStore } from '@/store/pianoStore';
import { useAudioEngine } from '@/hooks/useAudioEngine';

function buildWhiteNoteIndexMap(): Map<string, number> {
  const map = new Map<string, number>();
  WHITE_KEYS.forEach((k) => map.set(k.note, k.whiteIndex));
  return map;
}

function findPrecedingWhiteIndex(blackKey: PianoKeyData, whiteNoteMap: Map<string, number>): number {
  const baseNote = blackKey.note.replace('#', '');
  const octaveStr = blackKey.note.match(/\d+/)?.[0] ?? '4';
  const precedingWhiteNote = baseNote + octaveStr;
  const idx = whiteNoteMap.get(precedingWhiteNote);
  if (idx !== undefined) return idx;
  return 0;
}

const HAMMER_Z_OFFSET = 0.12;

export function Piano() {
  const { playNote, stopNote, ensureContext } = useAudioEngine();
  const isNotePressed = usePianoStore((s) => s.isNotePressed);

  const whiteNoteMap = useMemo(buildWhiteNoteIndexMap, []);

  const handlePress = useCallback(
    (note: string, freq: number) => {
      ensureContext();
      playNote(freq, note);
    },
    [ensureContext, playNote],
  );

  const handleRelease = useCallback(
    (note: string) => {
      stopNote(note);
    },
    [stopNote],
  );

  const whiteKeyElements = useMemo(
    () =>
      WHITE_KEYS.map((key) => {
        const x = getWhiteKeyX(key.whiteIndex);
        return (
          <PianoKey
            key={key.note}
            note={key.note}
            x={x}
            frontZ={KEYBOARD_FRONT_Z}
            onPress={() => handlePress(key.note, key.frequency)}
            onRelease={() => handleRelease(key.note)}
          />
        );
      }),
    [handlePress, handleRelease],
  );

  const blackKeyElements = useMemo(
    () =>
      BLACK_KEYS.map((key) => {
        const precedingWhiteIdx = findPrecedingWhiteIndex(key, whiteNoteMap);
        const x = getBlackKeyX(precedingWhiteIdx);
        return (
          <PianoKey
            key={key.note}
            note={key.note}
            isBlack
            x={x}
            frontZ={KEYBOARD_FRONT_Z}
            onPress={() => handlePress(key.note, key.frequency)}
            onRelease={() => handleRelease(key.note)}
          />
        );
      }),
    [handlePress, handleRelease, whiteNoteMap],
  );

  const whiteHammers = useMemo(
    () =>
      WHITE_KEYS.map((key) => {
        const x = getWhiteKeyX(key.whiteIndex);
        return (
          <Hammer
            key={`h-${key.note}`}
            x={x}
            z={KEYBOARD_FRONT_Z + WHITE_KEY_DEPTH + HAMMER_Z_OFFSET}
            isPressed={isNotePressed(key.note)}
          />
        );
      }),
    [isNotePressed],
  );

  const blackHammers = useMemo(
    () =>
      BLACK_KEYS.map((key) => {
        const precedingWhiteIdx = findPrecedingWhiteIndex(key, whiteNoteMap);
        const x = getBlackKeyX(precedingWhiteIdx);
        return (
          <Hammer
            key={`h-${key.note}`}
            x={x}
            z={KEYBOARD_FRONT_Z + WHITE_KEY_DEPTH + HAMMER_Z_OFFSET}
            isPressed={isNotePressed(key.note)}
            isBlack
          />
        );
      }),
    [isNotePressed, whiteNoteMap],
  );

  return (
    <group position={[0, 0, 0]}>
      <PianoBody />
      {whiteKeyElements}
      {blackKeyElements}
      {whiteHammers}
      {blackHammers}
      <NoteMarkers frontZ={KEYBOARD_FRONT_Z} />
    </group>
  );
}
