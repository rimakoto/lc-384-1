import { useCallback, useMemo } from 'react';
import { PianoBody } from './PianoBody';
import { PianoKey } from './PianoKey';
import { Hammer } from './Hammer';
import { NoteMarkers } from './NoteMarkers';
import {
  PIANO_KEYS,
  WHITE_KEYS,
  getWhiteKeyX,
  WHITE_KEY_DEPTH,
  WHITE_KEY_WIDTH,
  type PianoKeyData,
} from '@/utils/pianoKeys';
import { usePianoStore } from '@/store/pianoStore';
import { useAudioEngine } from '@/hooks/useAudioEngine';

function getBlackKeyXFromWhiteIdx(whiteIdx: number): number {
  return getWhiteKeyX(whiteIdx) + WHITE_KEY_WIDTH / 2;
}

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

export function Piano() {
  const { playNote, stopNote, ensureContext } = useAudioEngine();
  const pressNote = usePianoStore((s) => s.pressNote);
  const releaseNote = usePianoStore((s) => s.releaseNote);
  const isNotePressed = usePianoStore((s) => s.isNotePressed);

  const whiteNoteMap = useMemo(buildWhiteNoteIndexMap, []);

  const handlePress = useCallback(
    (note: string, freq: number) => {
      ensureContext();
      pressNote(note);
      playNote(freq, note);
    },
    [ensureContext, pressNote, playNote],
  );

  const handleRelease = useCallback(
    (note: string) => {
      releaseNote(note);
      stopNote(note);
    },
    [releaseNote, stopNote],
  );

  const whiteKeyElements = useMemo(
    () =>
      WHITE_KEYS.map((key) => {
        const x = getWhiteKeyX(key.whiteIndex);
        return (
          <PianoKey
            key={key.note}
            data={key}
            x={x}
            isPressed={isNotePressed(key.note)}
            onPress={() => handlePress(key.note, key.frequency)}
            onRelease={() => handleRelease(key.note)}
          />
        );
      }),
    [isNotePressed, handlePress, handleRelease],
  );

  const blackKeyElements = useMemo(
    () =>
      PIANO_KEYS.filter((k) => k.isBlack).map((key) => {
        const precedingWhiteIdx = findPrecedingWhiteIndex(key, whiteNoteMap);
        const x = getBlackKeyXFromWhiteIdx(precedingWhiteIdx);
        return (
          <PianoKey
            key={key.note}
            data={key}
            x={x}
            isPressed={isNotePressed(key.note)}
            onPress={() => handlePress(key.note, key.frequency)}
            onRelease={() => handleRelease(key.note)}
          />
        );
      }),
    [isNotePressed, handlePress, handleRelease, whiteNoteMap],
  );

  const hammers = useMemo(
    () =>
      WHITE_KEYS.map((key) => {
        const x = getWhiteKeyX(key.whiteIndex);
        return (
          <Hammer
            key={`h-${key.note}`}
            x={x}
            z={-WHITE_KEY_DEPTH / 2 - 0.05}
            isPressed={isNotePressed(key.note)}
          />
        );
      }),
    [isNotePressed],
  );

  return (
    <group position={[0, 0, 0]}>
      <PianoBody />
      {whiteKeyElements}
      {blackKeyElements}
      {hammers}
      <NoteMarkers />
    </group>
  );
}
