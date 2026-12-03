import type { ReactNode } from 'react';

type Props = {
  title: string;
  subtitle?: string;
  /** Desktop position + size. Ignored on mobile. */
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
  children: ReactNode;
  bodyClassName?: string;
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
  children,
  bodyClassName = '',
}: Props) {
  return (
    <section
      onPointerDown={onFocus}
      style={isDesktop ? { left: x, top: y, width: w, height: h, zIndex: z } : undefined}
      className={
        isDesktop
          ? `window absolute flex flex-col ${active ? '' : 'opacity-[0.985]'}`
          : 'window relative flex w-full flex-col'
      }
      aria-label={title}
    >
      <div
        className={`titlebar flex items-center gap-2.5 px-3 py-2 ${
          isDesktop ? '' : 'titlebar--static'
        }`}
        onPointerDown={isDesktop ? onDragStart : undefined}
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
        <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 border border-ink bg-paper/50" />
        <span className="meta flex-1 truncate text-[9px] tracking-[0.14em]">{title}</span>
        {subtitle && (
          <span className="meta hidden shrink-0 text-[8px] tracking-[0.1em] opacity-55 sm:block">
            {subtitle}
          </span>
        )}
      </div>

      <div className={`no-scrollbar min-h-0 flex-1 overflow-y-auto ${bodyClassName}`}>
        {children}
      </div>
    </section>
  );
}
