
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
  chrome = 'classic',
}: Props) {
  const about = chrome === 'about';
  const modern = chrome === 'modern' || about;
  const textedit = chrome === 'textedit';

  const handleDrag = (event: React.PointerEvent) => {
    if (!isDesktop) return;
    event.preventDefault();
    onDragStart?.(event);
  };

  const closeButton = (
    <button
      onClick={(event) => {
        event.stopPropagation();
        onClose();
      }}
      aria-label={`Close ${title}`}
      className="traffic traffic--close"
    />
  );

  return (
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
          <span className="flex shrink-0 items-center gap-[7px]">
            {closeButton}
            <span className="traffic traffic--min" aria-hidden="true" />
            <span className="traffic traffic--zoom" aria-hidden="true" />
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
          <span className="flex shrink-0 items-center gap-[7px]">
            {closeButton}
            <span className="traffic traffic--min" aria-hidden="true" />
            <span className="traffic traffic--zoom" aria-hidden="true" />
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
        className={`no-scrollbar min-h-0 flex-1 overflow-auto ${bodyClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
