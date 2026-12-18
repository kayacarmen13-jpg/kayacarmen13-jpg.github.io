
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type Props = {
  title: string;
  subtitle?: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  z?: number;
  isDesktop?: boolean;
  active?: boolean;
  onFocus?: () => void;
  onClose: () => void;
  onDragStart?: (event: React.PointerEvent) => void;
  windowRef?: (node: HTMLElement | null) => void;
  children: ReactNode;
  bodyClassName?: string;
  scrollResetKey?: string;
  chrome?: 'classic' | 'modern' | 'textedit' | 'about';
};

export default function Window({
  title,
  subtitle,
  x = 0,
  y = 0,
  w = 620,
  h = 560,
  z = 1,
  isDesktop = false,
  active = true,
  onFocus,
  onClose,
  onDragStart,
  windowRef,
  children,
  bodyClassName = '',
  scrollResetKey,
  chrome = 'classic',
}: Props) {
  const about = chrome === 'about';
  const modern = chrome === 'modern' || about;
  const textedit = chrome === 'textedit';

  const bodyRef = useRef<HTMLDivElement>(null);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isScrolling = useRef(false);
  const [showScrollHint, setShowScrollHint] = useState(false);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    const updateHint = () => {
      if (isScrolling.current) return;

      const remaining = body.scrollHeight - body.clientHeight - body.scrollTop;
      setShowScrollHint(remaining > 8);
    };

    const handleScroll = () => {
      isScrolling.current = true;
      setShowScrollHint(false);

      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }

      scrollTimerRef.current = setTimeout(() => {
        isScrolling.current = false;
        updateHint();
      }, 1200);
    };

    updateHint();

    const resizeObserver = new ResizeObserver(updateHint);
    resizeObserver.observe(body);
    if (body.firstElementChild) {
      resizeObserver.observe(body.firstElementChild);
    }

    const mutationObserver = new MutationObserver(updateHint);

    mutationObserver.observe(body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    body.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      body.removeEventListener('scroll', handleScroll);

      if (scrollTimerRef.current) {
        clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (scrollResetKey === undefined) return;
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [scrollResetKey]);

  const handleDrag = (event: React.PointerEvent) => {
    if (!isDesktop) return;
    event.preventDefault();
    onDragStart?.(event);
  };



  return (
    <>
      <style>{`
        .window-scroll-hint {
          position: sticky;
          z-index: 20;
          bottom: 12px;
          left: 50%;
          display: grid;
          place-items: center;
          width: 27px;
          height: 27px;
          margin: -39px auto 12px;
          border: 1px solid rgba(205, 147, 177, .7);
          border-radius: 50%;
          background:
            linear-gradient(135deg,
              rgba(255,255,255,.98) 0%,
              rgba(255,226,241,.96) 38%,
              rgba(222,197,237,.94) 72%,
              rgba(255,255,255,.98) 100%);
          color: #b66f96;
          font: 18px/1 Arial, sans-serif;
          text-shadow: 0 1px 2px rgba(255,255,255,.95);
          box-shadow:
            inset 0 1px 2px rgba(255,255,255,.95),
            0 2px 8px rgba(174, 112, 148, .17);
          pointer-events: none;
          animation: window-scroll-float 2.2s ease-in-out infinite;
        }

        @keyframes window-scroll-float {
          0%, 100% { transform: translateY(0); opacity: .82; }
          50% { transform: translateY(3px); opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .window-scroll-hint { animation: none; }
        }
      `}</style>

    <section
      ref={windowRef}
      onPointerDown={onFocus}
      style={{
        ...(isDesktop ? { left: x, top: y, width: w, height: h, zIndex: z } : {}),
        ...(about ? { borderColor: '#e8c9dc' } : {}),
      }}
      className={
        isDesktop
          ? `window absolute flex flex-col overflow-hidden ${
              active ? 'window--focused' : 'window--receded'
            }`
          : 'window relative flex w-full flex-col overflow-hidden'
      }
      aria-label={title}
    >
      {modern ? (
        <div
          className={`titlebar-modern flex shrink-0 items-center gap-2.5 px-3 py-2 ${
            isDesktop ? '' : 'titlebar--static'
          }`}
          style={
            about
              ? {
                  backgroundColor: '#faeef7',
                  borderBottom: '1px solid #e8c9dc',
                }
              : undefined
          }
          onPointerDown={handleDrag}
        >
          <span
            role="button"
            tabIndex={0}
            aria-label={`Close ${title}`}
            className="window-controls-close-zone flex shrink-0 items-center gap-[7px]"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={onClose}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onClose();
              }
            }}
          >
            <span className="traffic traffic--close" />
            <span className="traffic traffic--min" />
            <span className="traffic traffic--zoom" />
          </span>

          <span
            className={`min-w-0 flex-1 truncate text-center font-mono text-[10px] tracking-[0.02em] ${
              about ? 'text-[#79576d]' : 'text-ink/70'
            }`}
          >
            {title}
          </span>

          <span aria-hidden="true" className="w-[46px] shrink-0" />
        </div>
      ) : textedit ? (
        <div
          className={`textedit-titlebar flex shrink-0 items-center gap-2.5 px-3 py-2 ${
            isDesktop ? '' : 'titlebar--static'
          }`}
          onPointerDown={handleDrag}
        >
          <span
            role="button"
            tabIndex={0}
            aria-label={`Close ${title}`}
            className="window-controls-close-zone flex shrink-0 items-center gap-[7px]"
            onPointerDown={(event) => event.stopPropagation()}
            onClick={onClose}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onClose();
              }
            }}
          >
            <span className="traffic traffic--close" />
            <span className="traffic traffic--min" />
            <span className="traffic traffic--zoom" />
          </span>

          <span className="min-w-0 flex-1 text-center font-mono text-[11px] tracking-wide text-[#49313C]">
            {title}
          </span>

          <span aria-hidden="true" className="w-[46px] shrink-0" />
        </div>
      ) : (
        <div
          className={`titlebar flex shrink-0 items-center gap-2.5 px-3 py-2 ${
            isDesktop ? '' : 'titlebar--static'
          }`}
          onPointerDown={handleDrag}
        >
          <button
            onClick={(event) => {
              event.stopPropagation();
              onClose();
            }}
            aria-label={`Close ${title}`}
            className="grid h-5 w-5 shrink-0 place-items-center border border-ink bg-paper/70 text-[12px] leading-none transition-colors hover:bg-blush-deep hover:text-paper md:h-4 md:w-4 md:text-[11px]"
          >
            ×
          </button>

          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 border border-ink bg-paper/50"
          />

          <span className="meta flex-1 truncate text-[9px] tracking-[0.14em]">
            {title}
          </span>

          {subtitle && (
            <span className="meta hidden shrink-0 text-[8px] tracking-[0.1em] opacity-55 sm:block">
              {subtitle}
            </span>
          )}
        </div>
      )}

      <div
        ref={bodyRef}
        className={`no-scrollbar relative min-h-0 flex-1 overflow-auto ${bodyClassName}`}
      >
        {children}

        {showScrollHint && (
          <div
            aria-hidden="true"
            className="window-scroll-hint"
          >
            ↓
          </div>
        )}
      </div>
    </section>
    </>
  );
}
