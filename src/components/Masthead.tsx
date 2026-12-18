import { site } from '../content';

export default function Masthead({
  onOpenBusiness,
  onOpenCreative,
  onOpenAbout,
  onOpenContact,
}: {
  onOpenBusiness: () => void;
  onOpenCreative: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}) {
  const entries = [
    {
      title: 'BUSINESS',
      category: 'Writing & strategy',
      onClick: onOpenBusiness,
    },
    {
      title: 'EDITORIAL & CREATIVE',
      category: 'Essays & fiction',
      onClick: onOpenCreative,
    },
    {
      title: 'ABOUT',
      category: 'About',
      onClick: onOpenAbout,
    },
    {
      title: 'CONTACT',
      category: 'Contact',
      onClick: onOpenContact,
    },
  ];

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/40 pb-2">
        <p className="meta text-[8px] tracking-[0.2em] opacity-60">
          PORTFOLIO · {site.volume}
        </p>
        <p className="meta shrink-0 text-[8px] tracking-[0.2em] opacity-60">
          MONTRÉAL · 2026
        </p>
      </div>

      <h1 className="masthead__name mt-5">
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

      <div className="masthead__contact-links" aria-label="Contact links">
        <a href="mailto:kayacarmencopy@gmail.com">EMAIL</a>
        <span aria-hidden="true">·</span>
        <a href="https://www.linkedin.com/in/kaya-carmen-7105943a6/" target="_blank" rel="noreferrer">LINKEDIN</a>
        <span aria-hidden="true">·</span>
        <a href="https://cherrycokegirl33.substack.com/" target="_blank" rel="noreferrer">SUBSTACK</a>
      </div>
    </div>
  );
}
