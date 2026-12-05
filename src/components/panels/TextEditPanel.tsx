import { fragments } from '../../content';
import ApplePoem from '../ApplePoem';

export default function TextEditPanel() {
  const lines = fragments.filter((line) => line.trim().length > 0);
  const words = lines.join(' ').split(/\s+/).filter(Boolean).length;

  return (
    <div className="flex min-h-full flex-col bg-[#fbfaf4]">
      <div className="grid flex-1 sm:grid-cols-[1fr_154px]">
        <div className="border-ink/10 px-3 py-5 sm:border-r sm:px-5">
          <p className="meta mb-4 text-[7px] tracking-[0.18em] opacity-45">draft — not sent</p>

          <div className="space-y-0">
            {fragments.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="meta w-4 shrink-0 select-none text-right text-[8px] leading-[2.15] opacity-30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="min-w-0 flex-1 break-words font-mono text-[12.5px] leading-[2.15] tracking-[0.01em] text-ink/90">
                  {line || '\u00A0'}
                  {i === fragments.length - 1 && line && <span className="cursor ml-0.5" />}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="border-t border-ink/10 p-4 sm:border-t-0 sm:p-5">
          <ApplePoem className="mx-auto w-[132px] text-ink/85" />
          <p className="meta mt-3 text-center text-[7px] leading-[1.8] opacity-50">
            fig. a — an apple,
            <br />
            in words
          </p>

          <dl className="mt-5 space-y-3 border-t border-ink/15 pt-4">
            <div>
              <dt className="meta text-[7px] tracking-[0.16em] opacity-45">Angelic</dt>
              <dd className="italic-display mt-1 text-[15px] leading-[1.1] text-ink/85">
                tender, lit
              </dd>
            </div>
            <div>
              <dt className="meta text-[7px] tracking-[0.16em] opacity-45">Grotesque</dt>
              <dd className="italic-display mt-1 text-[15px] leading-[1.1] text-ink/85">
                tender, wet
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="sticky bottom-0 flex items-center justify-between gap-3 border-t border-ink/20 bg-bone/90 px-4 py-2 backdrop-blur-sm">
        <span className="meta text-[7px] tracking-[0.14em] opacity-55">
          {words} words · {lines.length} lines
        </span>
        <span className="meta text-[7px] tracking-[0.14em] opacity-45">utf-8 · saved just now</span>
      </div>
    </div>
  );
}
