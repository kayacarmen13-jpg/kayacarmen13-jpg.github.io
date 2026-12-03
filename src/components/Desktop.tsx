import { useCallback, useEffect, useRef, useState } from 'react';
import { deskItems, issues, memo, site } from '../content';
import DeskIcon from './DeskIcon';
import Machine from './Machine';
import Masthead from './Masthead';
import Ornament from './Ornament';
import Window from './Window';
import ReadingRoom from './panels/ReadingRoom';
import Article from './panels/Article';
import AboutPanel from './panels/AboutPanel';
import LetterPanel from './panels/LetterPanel';
import TrashPanel from './panels/TrashPanel';

type Win = {
  id: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
};

const SIZES: Record<string, { title: string; w: number; h: number }> = {
  reading: { title: 'selected_writing', w: 600, h: 600 },
  about: { title: 'the_human', w: 580, h: 590 },
  letter: { title: 'correspondence', w: 520, h: 470 },
  trash: { title: 'lost_drafts', w: 520, h: 450 },
  ...Object.fromEntries(
    issues.map((issue, i) => [
      `issue-${i}`,
      { title: `issue_0${i + 1} — ${issue.title.replace(/\.$/, '').toLowerCase()}`, w: 620, h: 620 },
    ]),
  ),
};

export default function Desktop({
  showIntro,
  texture,
  onTexture,
  dim,
  onDim,
}: {
  showIntro: boolean;
  texture: boolean;
  onTexture: () => void;
  dim: boolean;
  onDim: () => void;
}) {
  const [wins, setWins] = useState<Win[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const zRef = useRef(1);
  const drag = useRef<{ id: string; dx: number; dy: number; w: number } | null>(null);

  const [clock, setClock] = useState(new Date());
  useEffect(() => {
    const id = window.setInterval(() => setClock(new Date()), 20_000);
    return () => window.clearInterval(id);
  }, []);

  const focus = useCallback((id: string) => {
    zRef.current += 1;
    const z = zRef.current;
    setWins((ws) => ws.map((w) => (w.id === id ? { ...w, z } : w)));
    setActiveId(id);
  }, []);

  const open = useCallback(
    (id: string) => {
      const meta = SIZES[id];
      if (!meta) return;
      zRef.current += 1;
      const z = zRef.current;
      setActiveId(id);
      setWins((ws) => {
        const existing = ws.find((w) => w.id === id);
        if (existing) return ws.map((w) => (w.id === id ? { ...w, z } : w));

        const vw = window.innerWidth;
        const deskH = window.innerHeight - 36;
        const offset = (ws.length % 5) * 26;
        const h = Math.min(meta.h, deskH - 72);
        const x = Math.max(16, Math.min(vw - meta.w - 132, Math.max(vw * 0.46, 640) + offset));
        const y = Math.max(56, Math.min(deskH - h - 16, 96 + offset));
        return [...ws, { id, title: meta.title, x, y, w: meta.w, h, z }];
      });
    },
    [],
  );

  const close = useCallback((id: string) => {
    setWins((ws) => ws.filter((w) => w.id !== id));
    setActiveId((cur) => (cur === id ? null : cur));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeId) close(activeId);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId, close]);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      setWins((ws) =>
        ws.map((w) => {
          if (w.id !== d.id) return w;
          const x = Math.max(8, Math.min(window.innerWidth - d.w - 8, event.clientX - d.dx));
          const y = Math.max(42, Math.min(window.innerHeight - 60, event.clientY - d.dy));
          return { ...w, x, y };
        }),
      );
    };
    const up = () => {
      drag.current = null;
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);

  const startDrag = (win: Win) => (event: React.PointerEvent) => {
    focus(win.id);
    drag.current = { id: win.id, dx: event.clientX - win.x, dy: event.clientY - win.y, w: win.w };
  };

  const renderPanel = (id: string) => {
    if (id === 'reading') return <ReadingRoom onOpenIssue={(i) => open(`issue-${i}`)} />;
    if (id === 'about') return <AboutPanel />;
    if (id === 'letter') return <LetterPanel />;
    if (id === 'trash') return <TrashPanel />;
    const match = id.match(/^issue-(\d+)$/);
    if (match) {
      const index = Number(match[1]);
      return <Article issue={issues[index]} index={index} />;
    }
    return null;
  };

  const openIds = new Set(wins.map((w) => w.id));

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-sky text-ink">
      {/* Wallpaper */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/wallpaper.jpg"
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
            dim ? 'scale-105 opacity-[0.07] blur-[2px]' : 'scale-105 opacity-[0.2] blur-[1px]'
          } saturate-[0.8]`}
        />
        <div className="studio-light absolute inset-0" />
        <div className="grain absolute inset-0" />
      </div>

      {/* Menu bar */}
      <header className="relative z-[900] flex h-9 items-center gap-5 border-b border-ink bg-bone/85 px-4 backdrop-blur-sm">
        <button
          onClick={() => setWins([])}
          className="display shrink-0 text-[17px] leading-none"
          aria-label="Clear the desk"
          title="Clear the desk"
        >
          {site.mark}
        </button>
        <nav aria-label="Main" className="flex items-center gap-4 md:gap-6">
          {(
            [
              ['reading', 'Selected writing'],
              ['about', 'The human'],
              ['letter', 'Correspondence'],
            ] as [string, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => open(id)}
              className={`meta whitespace-nowrap text-[9px] tracking-[0.13em] transition-opacity hover:opacity-55 ${
                openIds.has(id) ? 'underline underline-offset-4' : 'opacity-75'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <span className="flex-1" />

        <button
          onClick={onDim}
          aria-pressed={dim}
          className="meta text-[8px] tracking-[0.13em] opacity-55 transition-opacity hover:opacity-100"
        >
          [{dim ? '×' : ' '}] wallpaper
        </button>
        {showIntro && (
          <button
            onClick={onTexture}
            aria-pressed={texture}
            className="meta hidden text-[8px] tracking-[0.13em] opacity-55 transition-opacity hover:opacity-100 sm:block"
          >
            [{texture ? '×' : ' '}] analog texture
          </button>
        )}
        <span className="meta hidden text-[8px] tracking-[0.13em] opacity-55 md:block">
          {clock.toLocaleDateString('en', { weekday: 'short' })} —{' '}
          {clock.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </header>

      {/* The desk */}
      <div className="absolute inset-x-0 bottom-0 top-9">
        {/* Landing: the masthead, or the shelved CRT intro */}
        {showIntro ? (
          <div className="absolute bottom-[5%] left-[3.5%] z-0 w-[min(43vw,560px)]">
            <Machine
              texture={texture}
              onContinue={() => open('reading')}
              screenClassName="h-[290px] xl:h-[330px]"
            />
            <p className="meta mt-3 text-center text-[8px] tracking-[0.22em] opacity-55">
              Kaya Carmen — Vol. 001 · Made slowly
            </p>
          </div>
        ) : (
          <>
            <Ornament className="masthead-mark pointer-events-none absolute left-[36%] top-[13%] z-0 hidden h-[340px] w-[340px] text-ink opacity-[0.10] xl:block" />
            <div className="absolute left-[3.5%] top-[10%] z-0 w-[min(42vw,520px)]">
              <Masthead
                onOpenReading={() => open('reading')}
                onOpenIssue={(i) => open(`issue-${i}`)}
              />
            </div>
          </>
        )}

        {/* Memo */}
        <div
          className={`note absolute w-[212px] ${
            showIntro
              ? 'left-[4.5%] top-[7%] hidden lg:block'
              : 'desk-note--low left-[4%] bottom-[7%]'
          }`}
          aria-hidden="true"
        >
          <p className="meta text-[7px] tracking-[0.16em] text-ink/65">
            Desk memo — {clock.toLocaleDateString('en', { month: 'short', day: 'numeric' })}
          </p>
          <p className="italic-display mt-2.5 text-[23px] leading-[1.04] text-ink/90">
            {memo.lines[0]}
            <br />
            {memo.lines[1]}
          </p>
          <p className="meta mt-2.5 text-[7px] tracking-[0.16em] text-ink/60">{memo.signoff}</p>
        </div>

        {/* Icons */}
        <div className="absolute right-4 top-5 flex flex-col gap-1.5">
          {deskItems.map((item) => (
            <DeskIcon
              key={item.id}
              kind={item.id as 'reading' | 'about' | 'letter' | 'trash'}
              label={item.label}
              hint={item.hint}
              open={openIds.has(item.id)}
              onOpen={() => open(item.id)}
            />
          ))}
        </div>

        {/* Folder on the desk */}
        <button
          onClick={() => open('reading')}
          className="group absolute bottom-[13%] right-[7%] hidden text-left lg:block"
          aria-label="Open selected writing"
        >
          <span className="folder-paper block" aria-hidden="true" />
          <span className="folder block">
            <span className="italic-display block text-[21px] leading-none text-ink/90 group-hover:text-ink">
              {deskItems.find((item) => item.id === 'reading')?.label ?? 'selected writing'}
            </span>
            <span className="meta mt-2.5 block text-[7px] tracking-[0.16em] text-ink/65">
              {issues.length} issues · 2025—26
            </span>
            <span className="meta mt-3 block text-[7px] tracking-[0.16em] text-ink/65">
              double-click? just click.
            </span>
          </span>
        </button>

        {/* Windows */}
        {wins.map((win) => (
          <Window
            key={win.id}
            title={win.title}
            subtitle={win.id.startsWith('issue-') ? 'reading room' : 'kaya_carmen'}
            x={win.x}
            y={win.y}
            w={win.w}
            h={win.h}
            z={win.z}
            isDesktop
            active={activeId === win.id}
            onFocus={() => focus(win.id)}
            onClose={() => close(win.id)}
            onDragStart={startDrag(win)}
          >
            {renderPanel(win.id)}
          </Window>
        ))}

        {wins.length === 0 && (
          <p className="meta absolute bottom-6 right-6 text-right text-[8px] leading-[2] opacity-55">
            Click an icon to open a window.
            <br />
            Drag the title bars.
          </p>
        )}
      </div>
    </div>
  );
}
