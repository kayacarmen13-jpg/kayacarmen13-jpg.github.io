
import { useCallback, useEffect, useRef, useState } from 'react';
import { deskItems, issues, site } from '../content';
import DeskIcon from './DeskIcon';
import Machine from './Machine';
import Masthead from './Masthead';
import ApplePoem from './ApplePoem';
import Window from './Window';
import EditorialIndex from './panels/EditorialIndex';
import Article from './panels/Article';
import AboutPanel from './panels/AboutPanel';
import LetterPanel from './panels/LetterPanel';
import Forgiveness from './panels/Forgiveness';
import CopyDesk from './panels/CopyDesk';
import ManuscriptPanel from './panels/ManuscriptPanel';
import MarketingBiz from './panels/MarketingBiz';
import CampaignPost from './panels/CampaignPost';

type Win = {
  id: string;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
};

const MENU_HEIGHT = 36;
const WINDOW_TITLEBAR = 44;

const SIZES: Record<string, { title: string; w: number; h: number }> = {
  copydesk: { title: 'web-copy.html', w: 1180, h: 900 },
  marketing: { title: 'MARKETING & B2B WORK', w: 1180, h: 900 },
  'campaign-0': { title: '01 — the first-date homepage', w: 560, h: 720 },
  'campaign-1': { title: '02 — the hinge effect', w: 560, h: 720 },
  'campaign-2': { title: '03 — dear synergy', w: 560, h: 720 },
  'campaign-3': { title: '04 — red flags & green flags', w: 560, h: 720 },
  'campaign-4': { title: '05 — bad pickup lines', w: 560, h: 720 },
  manuscript: { title: 'manuscript.docx', w: 760, h: 900 },
  editorial: { title: 'editorial', w: 720, h: 900 },
  about: { title: 'the_human', w: 580, h: 590 },
  letter: { title: 'correspondence', w: 600, h: 540 },
  forgiveness: { title: 'forgiveness.txt', w: 430, h: 230 },
  ...Object.fromEntries(
    issues.map((issue, i) => [
      `issue-${i}`,
      {
        title: `issue_0${i + 1} — ${issue.title.replace(/\.$/, '').toLowerCase()}`,
        w: 620,
        h: 620,
      },
    ]),
  ),
};

export default function Desktop({
  showIntro,
  texture,
  onTexture,
  dim,
}: {
  showIntro: boolean;
  texture: boolean;
  onTexture: () => void;
  dim: boolean;
  onDim: () => void;
}) {
  const [wins, setWins] = useState<Win[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const deskRef = useRef<HTMLDivElement>(null);
  const windowRefs = useRef(new Map<string, HTMLElement>());
  const zRef = useRef(1);

  const drag = useRef<{
    id: string;
    dx: number;
    dy: number;
    x: number;
    y: number;
    nextX: number;
    nextY: number;
    w: number;
  } | null>(null);

  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const id = window.setInterval(() => setClock(new Date()), 20_000);
    return () => window.clearInterval(id);
  }, []);

  const focus = useCallback((id: string) => {
    zRef.current += 1;
    const z = zRef.current;

    setWins((ws) =>
      ws.map((w) => (w.id === id ? { ...w, z } : w)),
    );

    setActiveId(id);
  }, []);

  const open = useCallback((id: string) => {
    const meta = SIZES[id];
    if (!meta) return;

    zRef.current += 1;
    const z = zRef.current;

    setActiveId(id);

    setWins((ws) => {
      const existing = ws.find((w) => w.id === id);

      if (existing) {
        return ws.map((w) => (w.id === id ? { ...w, z } : w));
      }

      const desk = deskRef.current;
      const deskW = desk?.clientWidth ?? window.innerWidth;
      const deskH = desk?.clientHeight ?? window.innerHeight - MENU_HEIGHT;

      const offset = (ws.length % 5) * 26;

      const maxW = Math.max(260, deskW - 32);
      const maxH = Math.max(220, deskH - 64);

      let h = Math.min(meta.h, maxH);
      let w = Math.min(meta.w, maxW);

      if (id === 'editorial') {
        w = Math.min(
          w,
          Math.max(260, (h - WINDOW_TITLEBAR) * (1400 / 1800)),
        );
        h = Math.min(h, (w * (1800 / 1400)) + WINDOW_TITLEBAR);
      }

      const x =
        id === 'forgiveness'
          ? 24
          : id === 'editorial'
            ? Math.max(8, (deskW - w) / 2 + 120)
            : id === 'copydesk' || id === 'marketing'
              ? Math.max(8, (deskW - w) / 2)
              : Math.max(
                  8,
                  Math.min(
                    deskW - w - 8,
                    Math.max(deskW * 0.46, 640) + offset,
                  ),
                );

      const y =
        id === 'forgiveness'
          ? Math.max(8, deskH - h - 24)
          : id === 'editorial' || id === 'copydesk' || id === 'marketing'
            ? 8
            : Math.max(8, Math.min(80 + offset, deskH - h - 16));

      return [...ws, { id, title: meta.title, x, y, w, h, z }];
    });
  }, []);

  // Keep both of these windows opening automatically.
  useEffect(() => {
    open('forgiveness');
    open('editorial');
  }, [open]);

  const close = useCallback((id: string) => {
    setWins((ws) => ws.filter((w) => w.id !== id));
    setActiveId((cur) => (cur === id ? null : cur));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && activeId) {
        close(activeId);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId, close]);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      const d = drag.current;
      const desk = deskRef.current;

      if (!d || !desk) return;

      const rect = desk.getBoundingClientRect();

      const x = Math.max(
        8,
        Math.min(
          rect.width - d.w - 8,
          event.clientX - rect.left - d.dx,
        ),
      );

      const y = Math.max(
        8,
        Math.min(
          rect.height - WINDOW_TITLEBAR,
          event.clientY - rect.top - d.dy,
        ),
      );

      d.nextX = x;
      d.nextY = y;

      const element = windowRefs.current.get(d.id);
      if (element) {
        element.style.transform = `translate3d(${x - d.x}px, ${y - d.y}px, 0)`;
      }
    };

    const up = () => {
      const d = drag.current;
      if (!d) return;

      const element = windowRefs.current.get(d.id);
      if (element) {
        element.style.left = `${d.nextX}px`;
        element.style.top = `${d.nextY}px`;
        element.style.transform = '';
        element.style.willChange = '';
      }

      setWins((ws) =>
        ws.map((w) =>
          w.id === d.id ? { ...w, x: d.nextX, y: d.nextY } : w,
        ),
      );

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

    const rect = deskRef.current?.getBoundingClientRect();
    if (!rect) return;

    drag.current = {
      id: win.id,
      dx: event.clientX - rect.left - win.x,
      dy: event.clientY - rect.top - win.y,
      x: win.x,
      y: win.y,
      nextX: win.x,
      nextY: win.y,
      w: win.w,
    };

    const element = windowRefs.current.get(win.id);
    if (element) element.style.willChange = 'transform';
  };

  const renderPanel = (id: string) => {
    if (id === 'copydesk') return <CopyDesk />;
    if (id === 'marketing') return <MarketingBiz onOpenPost={(i) => open(`campaign-${i}`)} />;

    const campaignMatch = id.match(/^campaign-(\d+)$/);
    if (campaignMatch) return <CampaignPost index={Number(campaignMatch[1])} />;
    if (id === 'manuscript') return <ManuscriptPanel />;

    if (id === 'editorial') {
      return <EditorialIndex onOpenArticle={(i) => open(`issue-${i}`)} />;
    }

    if (id === 'forgiveness') return <Forgiveness />;
    if (id === 'about') return <AboutPanel />;
    if (id === 'letter') return <LetterPanel />;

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
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${
          wins.length > 0 ? 'desktop-wallpaper--receded' : ''
        }`}
      >
        <img
          src="/wallpaper.jpg"
          alt=""
          className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
            dim
              ? 'scale-105 opacity-[0.07] blur-[2px]'
              : 'scale-105 opacity-[0.2] blur-[1px]'
          } saturate-[0.8]`}
        />
        <div className="studio-light absolute inset-0" />
        <div className="grain absolute inset-0" />

        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            wins.length > 0 ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            background: 'rgba(75, 125, 210, 0.035)',
            boxShadow: 'inset 0 0 100px rgba(75, 125, 210, 0.045)',
          }}
        />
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
              ['copydesk', 'BRAND WEB COPY'],
              ['marketing', 'MARKETING & B2B'],
              ['editorial', 'Editorial'],
              ['manuscript', 'Manuscript'],
              ['about', 'me.txt'],
            ] as [string, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => open(id)}
              className={`meta whitespace-nowrap text-[9px] tracking-[0.13em] transition-opacity hover:opacity-55 ${
                openIds.has(id)
                  ? 'underline underline-offset-4'
                  : 'opacity-75'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <span className="flex-1" />

        <button
          onClick={() => open('letter')}
          className="meta whitespace-nowrap text-[8px] font-bold tracking-[0.13em] transition-opacity hover:opacity-100"
        >
          WORK WITH ME ↗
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
          {clock.toLocaleTimeString('en', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </span>
      </header>

      {/* The desk */}
      <div
        ref={deskRef}
        className="absolute inset-x-0 bottom-0 top-9"
      >
        {showIntro ? (
          <div
            className={`absolute bottom-[5%] left-[3.5%] z-0 w-[min(43vw,560px)] ${
              wins.length > 0 ? 'desktop-receded' : ''
            }`}
          >
            <Machine
              texture={texture}
              onContinue={() => open('copydesk')}
              screenClassName="h-[290px] xl:h-[330px]"
            />

            <p className="meta mt-3 text-center text-[8px] tracking-[0.22em] opacity-55">
              Kaya Carmen — Vol. 001 · Made slowly
            </p>
          </div>
        ) : (
          <>
            <ApplePoem className="pointer-events-none absolute left-[35%] top-[9%] z-0 hidden h-[380px] w-[340px] text-ink opacity-[0.11] xl:block" />

            <div className="absolute left-[3.5%] top-[10%] z-0 w-[min(42vw,520px)]">
              <Masthead
                onOpenIssue={(i) => open(`issue-${i}`)}
                onOpenCopyDesk={() => open('copydesk')}
                onOpenAbout={() => open('about')}
                onOpenContact={() => open('letter')}
                onOpenManuscript={() => open('manuscript')}
              />
            </div>
          </>
        )}

        {/* Desktop icons */}
        <div className="absolute right-5 top-5 flex flex-col gap-4">
          {deskItems
            .filter((item) => item.id !== 'trash')
            .map((item) => (
              <DeskIcon
                key={item.id}
                kind={item.id as 'reading' | 'marketing' | 'editorial' | 'manuscript' | 'about' | 'letter'}
                label={item.label}
                hint={item.hint}
                open={openIds.has(item.id === 'reading' ? 'copydesk' : item.id)}
                onOpen={() => open(item.id === 'reading' ? 'copydesk' : item.id)}
              />
            ))}
        </div>

        {/* Windows */}
        {wins.map((win) => (
          <Window
            key={win.id}
            windowRef={(node) => {
              if (node) windowRefs.current.set(win.id, node);
              else windowRefs.current.delete(win.id);
            }}
            title={win.title}
            subtitle={
              win.id.startsWith('issue-') ? 'reading room' : 'kaya_carmen'
            }
            x={win.x}
            y={win.y}
            w={win.w}
            h={win.h}
            z={win.z}
            isDesktop
            chrome={
              win.id === 'about'
                ? 'about'
                : win.id === 'forgiveness' ||
                    win.id === 'copydesk' ||
                    win.id === 'marketing' ||
                    win.id.startsWith('campaign-') ||
                    win.id.startsWith('issue-')
                  ? 'modern'
                  : 'classic'
            }
            active={win.z === Math.max(...wins.map((w) => w.z))}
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
