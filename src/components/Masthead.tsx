
import { issues, site } from '../content';

export default function Masthead({
  onOpenIssue,
  onOpenCopyDesk,
  onOpenAbout,
  onOpenContact,
  onOpenManuscript,
}: {
  onOpenIssue: (index: number) => void;
  onOpenCopyDesk: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenManuscript: () => void;
}) {
  const entries = [
    {
      title: issues[0].title,
      category: issues[0].category.split(' / ')[0],
      onClick: () => onOpenIssue(0),
    },
    {
      title: 'BRAND_WEB_COPY.html',
      category: 'Web & editorial',
      onClick: onOpenCopyDesk,
    },
    {
      title: issues[1].title,
      category: issues[1].category.split(' / ')[0],
      onClick: () => onOpenIssue(1),
    },
    {
      title: 'about-me.txt',
      category: 'About',
      onClick: onOpenAbout,
    },
    {
      title: 'contact-me.txt',
      category: 'Contact',
      onClick: onOpenContact,
    },
  ];

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/40 pb-2">
        <p className="meta text-[8px] tracking-[0.2em] opacity-60">
          BRAND WEB COPY · {site.volume}
        </p>
        <p className="meta shrink-0 text-[8px] tracking-[0.2em] opacity-60">
          2025—26
        </p>
      </div>

      <h1
        className="mt-5"
        style={{
          fontFamily: '"Aston Script", cursive',
          fontSize: 'clamp(58px, .5vw, 100px)',
          fontWeight: 'normal',
          lineHeight: 1.1,
          letterSpacing: '-0.035em',
          color: '#D98EAF',
        }}
      >
        Kaya Carmen
      </h1>

      <p className="italic-display mt-5 max-w-[20em] text-[clamp(19px,1.6vw,24px)] leading-[1.18] text-ink/85">
        {site.intro}
      </p>

      <ul className="mt-6 border-t border-ink/30">
        {entries.map((entry, i) => (
          <li key={i}>
            <button
              onClick={entry.onClick}
              className="group flex w-full items-center gap-3 border-b border-ink/20 py-[9px] pr-1 text-left transition-colors hover:bg-blush/45"
            >
              <span className="meta w-4 shrink-0 text-[8px] tabular-nums opacity-50">
                {String(i + 1).padStart(2, '0')}
              </span>

              <span className="display flex-1 text-[clamp(17px,1.5vw,21px)] leading-[1.1] transition-opacity group-hover:opacity-60">
                {entry.title}
              </span>

              <span className="meta hidden shrink-0 text-[7px] tracking-[0.14em] opacity-50 sm:block">
                {entry.category}
              </span>

              <span
                aria-hidden="true"
                className="meta shrink-0 text-[9px] opacity-40 transition-all group-hover:translate-x-0.5 group-hover:opacity-80"
              >
                ↗
              </span>
            </button>
          </li>
        ))}
      </ul>

      <button
        onClick={onOpenManuscript}
        className="meta mt-4 text-[8px] tracking-[0.16em] underline decoration-ink/40 underline-offset-4 opacity-65 transition-opacity hover:opacity-100"
      >
        MANUSCRIPT EXCERPT: ALPINE, TEXAS →
      </button>
    </div>
  );
}
