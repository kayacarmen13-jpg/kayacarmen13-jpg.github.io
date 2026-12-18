
import { useCallback, useEffect, useRef, useState } from 'react';
import { issues, site } from '../content';
import DeskIcon from './DeskIcon';
import Machine from './Machine';
import Masthead from './Masthead';
import ApplePoem from './ApplePoem';
import Window from './Window';
import EditorialIndex from './panels/EditorialIndex';
import Article from './panels/Article';
import AboutPanel from './panels/AboutPanel';
import LetterPanel from './panels/LetterPanel';
import ManuscriptPanel from './panels/ManuscriptPanel';
import CampaignPost from './panels/CampaignPost';
import BusinessWorkspace, { type BusinessTab } from './panels/BusinessWorkspace';
import CreativeDirectory from './panels/CreativeDirectory';
import HomePanel from './panels/HomePanel';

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
  home: { title: 'STYLE AND SUBSTANCE', w: 760, h: 900 },
  'business-directory': { title: 'BUSINESS', w: 920, h: 780 },
  'creative-directory': { title: 'EDITORIAL & CREATIVE', w: 760, h: 650 },
  'campaign-0': { title: '01 — the first-date homepage', w: 560, h: 720 },
  'campaign-1': { title: '02 — the hinge effect', w: 560, h: 720 },
  'campaign-2': { title: '03 — dear synergy', w: 560, h: 720 },
  'campaign-3': { title: '04 — red flags & green flags', w: 560, h: 720 },
  'campaign-4': { title: '05 — bad pickup lines', w: 560, h: 720 },
  manuscript: { title: 'manuscript.docx', w: 760, h: 900 },
  editorial: { title: 'editorial', w: 720, h: 900 },
  about: { title: 'about_kaya', w: 580, h: 590 },
  letter: { title: 'correspondence', w: 600, h: 540 },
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
  const [businessTab, setBusinessTab] = useState<BusinessTab>('overview');
  const [businessSection, setBusinessSection] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [welcomeVisible, setWelcomeVisible] = useState(true);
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
        id === 'home'
          ? Math.max(8, (deskW - w) / 2 + 234)
          : id === 'business-directory' || id === 'creative-directory'
            ? Math.max(8, Math.min(deskW - w - 8, (deskW - w) / 2 + 234))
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
        id === 'home' || id === 'business-directory' || id === 'creative-directory'
          ? Math.max(8, (deskH - h) / 2)
          : id === 'editorial' || id === 'copydesk' || id === 'marketing'
              ? 8
              : Math.max(8, Math.min(80 + offset, deskH - h - 16));

      return [...ws, { id, title: meta.title, x, y, w, h, z }];
    });
  }, []);

  const openBusinessTab = (tab: BusinessTab, section: string | null = null) => {
    setBusinessTab(tab);
    setBusinessSection(section);
    open('business-directory');
  };

  // Open About on the desktop at startup.
  useEffect(() => {
    open('about');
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
    if (id === 'home') return <HomePanel onOpen={open} />;
    if (id === 'business-directory') {
      return (
        <BusinessWorkspace
          activeTab={businessTab}
          focusSection={businessSection}
          onTabChange={setBusinessTab}
          onOpen={open}
          onOpenPost={(i) => open(`campaign-${i}`)}
        />
      );
    }
    if (id === 'creative-directory') return <CreativeDirectory onOpen={open} onBack={() => close(id)} />;

    const campaignMatch = id.match(/^campaign-(\d+)$/);
    if (campaignMatch) return <CampaignPost index={Number(campaignMatch[1])} />;
    if (id === 'manuscript') return <ManuscriptPanel />;

    if (id === 'editorial') {
      return <EditorialIndex onOpenArticle={(i) => open(`issue-${i}`)} />;
    }

    if (id === 'about') {
      return (
        <AboutPanel
          onOpen={(target) =>
            target === 'editorial-blogs'
            ? openBusinessTab('marketing', 'published-articles')
            : target === 'marketing'
              ? openBusinessTab('marketing', 'campaign-posts')
              : target === 'copydesk'
                ? openBusinessTab('copydesk')
                : open(target)
          }
        />
      );
    }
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
      <header className="desktop-menubar relative z-[900] flex h-9 items-center gap-5 px-4">
        <button
          onClick={() => setWins([])}
          className="desktop-menubar__brand display shrink-0 text-[17px] leading-none"
          aria-label="Clear the desk"
          title="Clear the desk"
        >
          {site.mark}
        </button>

        <nav aria-label="Main" className="flex items-center gap-5 md:gap-6">
          <button
            type="button"
            onClick={() => openBusinessTab('overview')}
            className="desktop-menubar__item meta whitespace-nowrap text-[10px] font-semibold tracking-[0.13em]"
          >
            BUSINESS
          </button>
          <button
            type="button"
            onClick={() => open('creative-directory')}
            className="desktop-menubar__item meta whitespace-nowrap text-[10px] font-semibold tracking-[0.13em]"
          >
            EDITORIAL &amp; CREATIVE
          </button>
        </nav>

          <button
            onClick={() => {
              open('about');
            }}
            className={`desktop-menubar__item meta whitespace-nowrap text-[10px] font-semibold tracking-[0.13em] ${
              openIds.has('about') ? 'is-open' : ''
            }`}
          >
            ABOUT
          </button>

        <span className="flex-1" />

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

        <button
          onClick={() => open('letter')}
          className="desktop-menubar__contact meta whitespace-nowrap text-[9px] font-bold tracking-[0.13em]"
        >
          CONTACT ME ↗
        </button>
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
              onContinue={() => openBusinessTab('copydesk')}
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
                onOpenBusiness={() => openBusinessTab('overview')}
                onOpenCreative={() => open('creative-directory')}
                onOpenAbout={() => open('about')}
                onOpenContact={() => open('letter')}
              />
            </div>
          </>
        )}

        {/* Incoming Messages notification */}
        {false && welcomeVisible && (
          <aside
            className="mac-message-notification"
            role="status"
            aria-label="A welcome message from Kaya"
            onAnimationEnd={() => setWelcomeVisible(false)}
          >
            <div className="mac-message-avatar-wrap" aria-hidden="true">
              <img
                className="mac-message-avatar"
                src="/about/portraiteditorial-notification.jpg"
                alt=""
                draggable="false"
              />
              <span className="mac-message-app-icon">
                <svg viewBox="0 0 32 32" fill="none">
                  <path
                    d="M7 7.5h18a3.5 3.5 0 0 1 3.5 3.5v9a3.5 3.5 0 0 1-3.5 3.5H14l-6.5 4v-4.2A3.5 3.5 0 0 1 4 20V11a3.5 3.5 0 0 1 3-3.5Z"
                    fill="white"
                  />
                </svg>
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-3">
                <p className="m-0 text-[12px] font-semibold text-[#292329]">
                  kaya carmen
                </p>
                <span className="text-[10px] text-[#827780]">now</span>
              </div>
              <p className="mt-1 mb-0 text-[12px] leading-[1.45] text-[#393139]">
                <em className="font-bold">ARE YOU LOOKING AT MY MACBOOK!?!?!</em>{" "}
                Kidding, enjoy 💝
              </p>
            </div>

            <button
              type="button"
              onClick={() => setWelcomeVisible(false)}
              aria-label="Dismiss welcome message"
              className="mac-message-close"
            >
              ×
            </button>
          </aside>
        )}

        {/* Desktop icons */}
        <div className="desktop-folders absolute right-5 top-5 flex flex-col gap-4">
          <DeskIcon kind="reading" label="BUSINESS"
            hint="Business writing and strategy"
            open={openIds.has('business-directory')}
            onOpen={() => openBusinessTab('overview')} />
          <DeskIcon kind="marketing" label="CREATIVE"
            hint="Editorial, essays and fiction"
            open={openIds.has('creative-directory')}
            onOpen={() => open('creative-directory')} />
          <DeskIcon kind="about" label="ABOUT"
            hint="About Kaya"
            open={openIds.has('about')}
            onOpen={() => open('about')} />
          <DeskIcon kind="letter" label="CONTACT ME"
            hint="Get in touch"
            open={openIds.has('letter')}
            onOpen={() => open('letter')} />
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
            scrollResetKey={win.id === 'business-directory' ? businessTab : undefined}
            chrome={
              win.id === 'about' || win.id === 'home'
                ? 'about'
                : win.id === 'business-directory' ||
                    win.id === 'creative-directory' ||
                    win.id === 'letter' ||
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
