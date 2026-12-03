import { issues, site } from '../content';

/**
 * The title page printed straight onto the desk. This is what you land on
 * while the CRT intro is shelved.
 */
export default function Masthead({
  onOpenReading,
  onOpenIssue,
}: {
  onOpenReading: () => void;
  onOpenIssue: (index: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-ink/40 pb-2">
        <p className="meta text-[8px] tracking-[0.2em] opacity-60">
          Selected writing · {site.volume}
        </p>
        <p className="meta shrink-0 text-[8px] tracking-[0.2em] opacity-60">2025—26</p>
      </div>

      <h1 className="mt-5">
        <span className="display block text-[clamp(56px,7vw,92px)] leading-[0.78]">Kaya</span>
        <span className="italic-display mt-2 block text-[clamp(56px,7vw,92px)] leading-[0.95]">
          Carmen
        </span>
      </h1>

      <p className="italic-display mt-5 max-w-[20em] text-[clamp(19px,1.6vw,24px)] leading-[1.18] text-ink/85">
        {site.intro}
      </p>

      <ul className="mt-6 border-t border-ink/30">
        {issues.map((issue, i) => (
          <li key={issue.id}>
            <button
              onClick={() => onOpenIssue(i)}
              className="group flex w-full items-center gap-3 border-b border-ink/20 py-[9px] pr-1 text-left transition-colors hover:bg-blush/45"
            >
              <span className="meta w-4 shrink-0 text-[8px] tabular-nums opacity-50">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="display flex-1 text-[clamp(17px,1.5vw,21px)] leading-[1.1] transition-opacity group-hover:opacity-60">
                {issue.title}
              </span>
              <span className="hidden shrink-0 items-center gap-1.5 sm:flex">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5"
                  style={{ backgroundColor: issue.plate }}
                />
                <span className="meta text-[7px] tracking-[0.14em] opacity-50">
                  {issue.category.split(' / ')[0]}
                </span>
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
        onClick={onOpenReading}
        className="meta mt-4 text-[8px] tracking-[0.16em] underline decoration-ink/40 underline-offset-4 opacity-65 transition-opacity hover:opacity-100"
      >
        open the reading room →
      </button>
    </div>
  );
}
