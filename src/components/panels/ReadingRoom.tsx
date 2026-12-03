import { issues, site } from '../../content';
import Ornament from '../Ornament';

export default function ReadingRoom({ onOpenIssue }: { onOpenIssue: (index: number) => void }) {
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-baseline justify-between border-b border-ink/25 pb-2">
        <p className="meta text-[9px] opacity-65">01 / The reading room</p>
        <p className="meta text-[9px] opacity-55">{site.volume}</p>
      </div>

      <h2 className="display mt-6 text-[clamp(34px,3.4vw,44px)] leading-[0.98]">
        Pretty words.
        <br />
        <span className="italic-display">Real innards.</span>
      </h2>

      <p className="mt-4 max-w-[30em] text-[15px] leading-[1.75] opacity-80">
        Essays, editorial, and other evidence of being alive. Pick up an issue — the pages scroll.
      </p>

      <ul className="mt-7 space-y-2.5">
        {issues.map((issue, i) => (
          <li key={issue.id}>
            <button
              onClick={() => onOpenIssue(i)}
              className="group flex w-full items-center gap-4 border border-ink/35 bg-paper px-3 py-3 text-left transition-colors hover:border-ink hover:bg-blush/60"
            >
              <span
                className="grid h-12 w-10 shrink-0 place-items-center text-paper"
                style={{ backgroundColor: issue.plate }}
              >
                <Ornament className="h-7 w-7 opacity-90" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="meta block text-[8px] opacity-60">{issue.category}</span>
                <span className="display mt-1 block truncate text-[19px] leading-tight">
                  {issue.title}
                </span>
              </span>
              <span className="meta shrink-0 text-[8px] opacity-55">
                {issue.pages} pp.
              </span>
              <span aria-hidden="true" className="meta shrink-0 text-[10px] opacity-55 group-hover:opacity-80">
                ↗
              </span>
            </button>
          </li>
        ))}
      </ul>

      <p className="meta mt-6 text-[8px] leading-[2] opacity-55">
        Concept issues · sample copy · replace in content.ts
      </p>
    </div>
  );
}
