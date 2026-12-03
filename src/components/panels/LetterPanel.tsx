import { site } from '../../content';
import Ornament from '../Ornament';

export default function LetterPanel() {
  return (
    <div className="p-6 md:p-9">
      <p className="meta text-[9px] opacity-65">03 / Correspondence</p>

      <h2 className="display mt-5 text-[clamp(30px,3.4vw,42px)] leading-[0.99]">
        Have something
        <br />
        <span className="italic-display">in mind?</span>
      </h2>

      <p className="mt-5 max-w-[28em] text-[15.5px] leading-[1.8]">
        A commission, a collaboration, a good book. Tell me what you’re making and what it needs to
        sound like. I answer everything, eventually.
      </p>

      <a
        href={`mailto:${site.contact}`}
        className="mt-7 inline-block border border-ink bg-paper px-4 py-2.5 text-[13px] transition-colors hover:bg-blush"
      >
        {site.contact} ↗
      </a>

      <div className="mt-8 flex items-end justify-between border-t border-ink/25 pt-4">
        <div>
          <p className="meta text-[8px] opacity-55">Response time</p>
          <p className="mt-1 text-[13.5px]">2–3 days, usually</p>
        </div>
        <div className="text-right">
          <p className="meta text-[8px] opacity-55">Elsewhere</p>
          <p className="mt-1 text-[13.5px]">Instagram · Are.na</p>
        </div>
      </div>

      <div className="mt-8 flex items-center gap-4">
        <Ornament className="h-10 w-10 opacity-30" />
        <p className="meta text-[8px] leading-[2] opacity-55">
          No pitch decks required.
          <br />
          No password either.
        </p>
      </div>
    </div>
  );
}
