import { useCallback, useEffect, useRef, useState } from 'react';

interface ActiveVoice {
  osc: OscillatorNode;
  gain: GainNode;
}

export function useAudioEngine() {
  const ctxRef = useRef<AudioContext | null>(null);
  const voicesRef = useRef<Map<string, ActiveVoice>>(new Map());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    return () => {
      voicesRef.current.forEach(({ osc, gain }) => {
        try {
          osc.stop();
          osc.disconnect();
          gain.disconnect();
        } catch {
          /* noop */
        }
      });
      voicesRef.current.clear();
      ctxRef.current?.close().catch(() => undefined);
    };
  }, []);

  const ensureContext = useCallback(() => {
    if (!ctxRef.current) {
      const AC =
        (window as unknown as { AudioContext: typeof AudioContext; webkitAudioContext?: typeof AudioContext })
          .AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new AC();
      setIsReady(true);
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => undefined);
    }
    return ctxRef.current;
  }, []);

  const playNote = useCallback(
    (frequency: number, noteId: string) => {
      const ctx = ensureContext();
      if (voicesRef.current.has(noteId)) return;

      const now = ctx.currentTime;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const osc3 = ctx.createOscillator();

      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc3.type = 'sine';

      osc1.frequency.setValueAtTime(frequency, now);
      osc2.frequency.setValueAtTime(frequency * 2, now);
      osc3.frequency.setValueAtTime(frequency * 3, now);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, now);
      masterGain.gain.linearRampToValueAtTime(0.35, now + 0.008);
      masterGain.gain.linearRampToValueAtTime(0.25, now + 0.12);

      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      const g3 = ctx.createGain();
      g1.gain.value = 0.6;
      g2.gain.value = 0.2;
      g3.gain.value = 0.08;

      osc1.connect(g1).connect(masterGain);
      osc2.connect(g2).connect(masterGain);
      osc3.connect(g3).connect(masterGain);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 6000;
      filter.Q.value = 0.5;

      masterGain.connect(filter);
      filter.connect(ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc3.start(now);

      voicesRef.current.set(noteId, {
        osc: osc1,
        gain: masterGain,
      });

      osc2.onended = () => {
        osc2.disconnect();
        g2.disconnect();
      };
      osc3.onended = () => {
        osc3.disconnect();
        g3.disconnect();
      };
    },
    [ensureContext],
  );

  const stopNote = useCallback((noteId: string) => {
    const voice = voicesRef.current.get(noteId);
    const ctx = ctxRef.current;
    if (!voice || !ctx) return;

    const now = ctx.currentTime;
    voice.gain.gain.cancelScheduledValues(now);
    const current = voice.gain.gain.value;
    voice.gain.gain.setValueAtTime(current, now);
    voice.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

    voice.osc.stop(now + 0.55);
    setTimeout(() => {
      try {
        voice.osc.disconnect();
        voice.gain.disconnect();
      } catch {
        /* noop */
      }
      voicesRef.current.delete(noteId);
    }, 600);
  }, []);

  return { playNote, stopNote, isReady, ensureContext };
}
