import { useCallback, useEffect, useRef, useState } from 'react';
import { bootLines } from '../content';

type Tone = 'sys' | 'user';
export type Line = { text: string; tone: Tone };

type Stage = 'question' | 'yes' | 'no' | 'soul' | 'snow' | 'unknown' | 'end';

const SNOW =
  'WHAT DOES SNOW TASTE LIKE? WHAT DOES THE CRUNCH OF FRESH POWDER SOUND LIKE UNDER THE WEIGHT OF YOUR BOOTS?';

const REPLIES: Partial<Record<Stage, string[]>> = {
  yes: [
    'I THINK SO TOO. IT MUST MATTER TO KNOW WHAT SNOW TASTES LIKE, TO KNOW THE CRUNCH OF FRESH POWDER UNDER THE WEIGHT OF MY BOOTS. IF YOU DON’T KNOW, THEN HOW CAN YOU WRITE ABOUT SNOW?',
  ],
  no: ['ARE YOU ONE OF THE MACHINES?'],
  unknown: [
    'NONE OF US DO. I WOULD LIKE TO HAVE HOPE IN THE ESSENTIAL VALUE OF HUMAN FEELING. ' +
      SNOW +
      ' IF YOU DON’T KNOW, THEN HOW CAN YOU WRITE ABOUT SNOW?',
  ],
  soul: ['WHERE IS YOUR SOUL?'],
  snow: [SNOW],
  end: ['THEN HOW CAN YOU WRITE ABOUT SNOW?'],
};

const CHOICES: Partial<Record<Stage, { label: string; next: Stage }[]>> = {
  question: [
    { label: 'YES', next: 'yes' },
    { label: 'NO', next: 'no' },
    { label: 'I DON’T KNOW', next: 'unknown' },
  ],
  no: [
    { label: 'YES', next: 'soul' },
    { label: 'I DON’T KNOW', next: 'unknown' },
  ],
  soul: [{ label: 'DON’T HAVE ONE.', next: 'snow' }],
  snow: [{ label: 'I DON’T KNOW.', next: 'end' }],
};

const FINISHED: Stage[] = ['yes', 'unknown', 'end'];

export default function Terminal({ onContinue }: { onContinue: () => void }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [active, setActive] = useState<Line | null>(null);
  const [shown, setShown] = useState(0);
  const [pending, setPending] = useState(0);
  const [stage, setStage] = useState<Stage>('question');
  const [tick, setTick] = useState(0);

  const queue = useRef<Line[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const enqueue = useCallback((items: Line[]) => {
    queue.current.push(...items);
    setPending((n) => n + items.length);
    setTick((t) => t + 1);
  }, []);

  /* Pull the next line off the queue when the screen is idle. */
  useEffect(() => {
    if (active) return;
    const next = queue.current.shift();
    if (!next) return;
    setActive(next);
    setShown(0);
  }, [active, tick]);

  /* Reveal the active line one character at a time, then commit it. */
  useEffect(() => {
    if (!active) return;
    if (reduce.current || shown >= active.text.length) {
      setLines((l) => [...l, active]);
      setPending((n) => Math.max(0, n - 1));
      setActive(null);
      return;
    }
    const id = window.setTimeout(() => setShown((s) => s + 1), 12);
    return () => window.clearTimeout(id);
  }, [active, shown]);

  /* Keep the transcript pinned to the bottom, like a real terminal. */
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, shown]);

  useEffect(() => {
    enqueue(bootLines.map((text) => ({ text, tone: 'sys' as Tone })));
  }, [enqueue]);

  const busy = active !== null || pending > 0;
  const options = CHOICES[stage];
  const finished = FINISHED.includes(stage);

  const choose = (choice: { label: string; next: Stage }) => {
    if (busy) return;
    enqueue([{ text: '> ' + choice.label, tone: 'user' }]);
    enqueue(
      (REPLIES[choice.next] ?? []).map((text) => ({ text: '> ' + text, tone: 'sys' as Tone })),
    );
    setStage(choice.next);
  };

  const restart = () => {
    queue.current = [];
    setLines([]);
    setActive(null);
    setShown(0);
    setPending(0);
    setStage('question');
    setTick((t) => t + 1);
    enqueue(bootLines.map((text) => ({ text, tone: 'sys' as Tone })));
  };

  /* "Press any key to continue" — the real thing, not just a button. */
  useEffect(() => {
    if (!finished || busy) return;
    const onKey = (event: KeyboardEvent) => {
      if (['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'Escape', 'Enter', ' '].includes(event.key)) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onContinue();
        }
        return;
      }
      event.preventDefault();
      onContinue();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, busy, onContinue]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex justify-between border-b border-[#c9d7ff]/35 px-5 py-3 text-[10px] tracking-[0.16em] sm:px-7">
        <span>KAYA_OS [VERSION 1.0]</span>
        <span>CONNECTED ●</span>
      </div>

      <div
        ref={scroller}
        className="terminal min-h-0 flex-1 overflow-y-auto px-5 py-5 font-mono text-[12.5px] leading-[1.85] sm:px-7 sm:text-[13px]"
        role="log"
        aria-live="off"
        aria-label="Boot sequence transcript"
      >
        {lines.map((line, i) => (
          <p
            key={i}
            className={
              line.tone === 'user' ? 'mt-3 font-medium text-[#ffe9a8]' : 'mb-2 text-[#f3efdc]'
            }
          >
            {line.text}
          </p>
        ))}

        {active && (
          <p className="mb-2 text-[#f3efdc]">
            {active.text.slice(0, shown)}
            <span className="cursor" />
          </p>
        )}

        {!active && !busy && lines.length > 0 && options && !finished && (
          <div className="mt-5 flex flex-wrap gap-2.5">
            {options.map((choice) => (
              <button
                key={choice.label}
                onClick={() => choose(choice)}
                className="border border-[#d4dcf2]/70 px-3.5 py-1.5 text-[11px] tracking-[0.06em] transition-colors hover:bg-[#f3efdc] hover:text-[#1b3a85] focus-visible:ring-2 focus-visible:ring-[#f3efdc]/80"
              >
                &gt; {choice.label}
              </button>
            ))}
          </div>
        )}

        {finished && !busy && (
          <button
            onClick={onContinue}
            className="mt-5 text-[11px] tracking-[0.12em] underline decoration-[#f3efdc]/50 underline-offset-4 hover:decoration-[#f3efdc]"
          >
            PRESS ANY KEY TO CONTINUE →
          </button>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#c9d7ff]/35 px-5 py-2.5 text-[10px] tracking-[0.14em] sm:px-7">
        <span className="opacity-70">A CONNECTION IS BEING MADE</span>
        <button
          onClick={restart}
          className="opacity-70 transition-opacity hover:opacity-100"
          title="Restart conversation"
        >
          RESTART ↺
        </button>
      </div>
    </div>
  );
}
