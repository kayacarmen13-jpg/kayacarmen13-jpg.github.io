import { issues, site } from '../../content';

const orderedItems = [
  { type: 'issue', id: 'issue-01', number: '01' },
  { type: 'copydesk', id: 'borntostandout', number: '02' },
  { type: 'issue', id: 'issue-02', number: '03' },
  { type: 'issue', id: 'issue-03', number: '04' },
  { type: 'issue', id: 'issue-04', number: '05' },
] as const;

export default function ReadingRoom({
  onOpenIssue,
  onOpenCopyDesk,
}: {
  onOpenIssue: (index: number) => void;
  onOpenCopyDesk: () => void;
}) {
  return (
    <div className="p-6 md:p-8">
      <div className="flex items-baseline justify-between pb-2">
        <p className="meta text-[9px] opacity-65">
          01 / The reading room
        </p>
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

      <ol className="mt-8">
        {orderedItems.map((item) => {
          if (item.type === 'copydesk') {
            return (
              <li key={item.id}>
                <button
                  onClick={onOpenCopyDesk}
                  className="group grid w-full grid-cols-[30px_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-ink/20 py-4 text-left transition-opacity hover:opacity-60"
                >
                  <span className="meta text-[10px] opacity-50">
                    {item.number}
                  </span>

                  <span className="min-w-0">
                    <span className="display block text-[19px] leading-tight">
                      The Born To Stand Out — Perfume Brand Re-Write
                    </span>
                    <span className="mt-1 block font-chopin text-[19px] leading-none">
                      Beauty / fragrance
                    </span>
                  </span>

                  <span className="meta text-[8px] opacity-55">
                    WEB COPY
                  </span>
                </button>
              </li>
            );
          }

          const issue = issues.find((entry) => entry.id === item.id);
          if (!issue) return null;

          const issueIndex = issues.findIndex(
            (entry) => entry.id === item.id,
          );

          return (
            <li key={item.id}>
              <button
                onClick={() => onOpenIssue(issueIndex)}
                className="group grid w-full grid-cols-[30px_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-ink/20 py-4 text-left transition-opacity hover:opacity-60"
              >
                <span className="meta text-[10px] opacity-50">
                  {item.number}
                </span>

                <span className="min-w-0">
                  <span className="display block text-[19px] leading-tight">
                    {issue.title}
                  </span>
                  <span className="mt-1 block font-chopin text-[19px] leading-none">
                    {issue.category.charAt(0) +
                      issue.category.slice(1).toLowerCase()}
                  </span>
                </span>

                <span className="meta text-[8px] opacity-55">
                  {issue.pages} pp.
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <p className="meta mt-6 text-[8px] leading-[2] opacity-55">
        Selected writing · Vol. 001
      </p>
    </div>
  );
}