import { useEffect, useRef, useState } from 'react';

const DURATION = 520;
const ease = (t) => 1 - (1 - t) ** 3; // ease-out cubic

// Read in effects and callbacks only, never during render.
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const shapeOf = (v) => (Array.isArray(v) ? v.map((x) => (x === null ? '0' : '1')).join('') : typeof v);
const compatible = (a, b) => shapeOf(a) === shapeOf(b);
const same = (a, b) => (Array.isArray(a) ? a.every((v, i) => v === b[i]) : a === b);
const lerp = (a, b, t) =>
  Array.isArray(b) ? b.map((v, i) => (v === null ? null : a[i] + (v - a[i]) * t)) : a + (b - a) * t;

/**
 * Animate a number, or an array of numbers (nulls allowed), towards `target`.
 * The first render returns `target` itself, so the prerendered HTML matches
 * the browser's first render. A change of shape (different length or nulls)
 * jumps straight to the new value, as does everything under
 * prefers-reduced-motion.
 */
export const useTweened = (target, duration = DURATION) => {
  const key = JSON.stringify(target);
  const [frame, setFrame] = useState(() => ({ key, value: target }));
  const shown = useRef(target);

  useEffect(() => {
    const to = JSON.parse(key);
    const from = shown.current;
    let raf = 0;
    if (!compatible(from, to) || same(from, to) || duration <= 0 || prefersReducedMotion()) {
      shown.current = to;
      raf = requestAnimationFrame(() => setFrame((f) => (f.key === key ? f : { key, value: to })));
      return () => cancelAnimationFrame(raf);
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const value = t < 1 ? lerp(from, to, ease(t)) : to;
      shown.current = value;
      setFrame({ key, value });
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [key, duration]);

  if (frame.key === key) return frame.value;
  return compatible(frame.value, target) ? frame.value : target;
};

/** A number that counts briefly to each new value. */
export const AnimatedNumber = ({ value, format }) => {
  const shown = useTweened(value);
  return format(shown);
};

/**
 * Steps a month selection through a year on a timer. `month` is 'all' or
 * 0-11; `onStep` receives the next month. Play starts from January (or from
 * the selected month), stops after December, and never starts by itself.
 * `play(from, to)` plays just those months, e.g. an event's.
 */
export const usePlayer = ({ month, onStep, steps = 12, interval = 1500 }) => {
  const [playing, setPlaying] = useState(false);
  const [stopAt, setStopAt] = useState(steps - 1);
  const stepRef = useRef(onStep);

  useEffect(() => {
    stepRef.current = onStep;
  });

  useEffect(() => {
    if (!playing) return undefined;
    const atEnd = month !== 'all' && month >= stopAt;
    const id = setTimeout(() => {
      if (atEnd) setPlaying(false);
      else stepRef.current(month === 'all' ? 0 : month + 1);
    }, interval);
    return () => clearTimeout(id);
  }, [playing, month, stopAt, interval]);

  const play = (from = null, to = steps - 1) => {
    if (from !== null) stepRef.current(from);
    else if (month === 'all' || month >= steps - 1) stepRef.current(0);
    setStopAt(to);
    setPlaying(true);
  };
  const pause = () => setPlaying(false);

  return { playing, play, pause, toggle: () => (playing ? pause() : play()) };
};
