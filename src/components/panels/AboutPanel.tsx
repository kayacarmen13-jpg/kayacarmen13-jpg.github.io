import { site } from '../../content';
import Ornament from '../Ornament';

export default function AboutPanel() {
  return (
    <div className="p-6 md:p-9">
      <p className="meta text-[9px] opacity-65">02 / The human</p>

      <h2 className="display mt-5 text-[clamp(30px,3.4vw,42px)] leading-[0.99]">
        A soft thing.
        <br />
        <span className="italic-display">In a hard world.</span>
      </h2>

      <div className="mt-7 grid gap-6 sm:grid-cols-[1fr_140px]">
        <div className="article-body text-[15.5px]">
          <p>
            I’m {site.name}. A writer drawn to the beautiful and the unsettling, the ordinary and
            the divine. This is a home for words with a point of view — and a pulse.
          </p>
          <p>
            I write essays, culture pieces, editorial, and copy that sounds like a person wrote it.
            Because one did. I’m interested in the place where tenderness meets machinery: bodies,
            screens, relics, and the small rituals we use to prove we were here.
          </p>
        </div>

        <figure className="order-first m-0 sm:order-last">
          <div className="grid aspect-[3/4] place-items-center border border-ink/40 bg-blush">
            <Ornament className="h-20 w-20 opacity-70" />
          </div>
          <figcaption className="meta mt-2 text-[7px] leading-[1.9] opacity-55">
            Fig. 02 — the author,
            <br />
            photographed badly.
          </figcaption>
        </figure>
      </div>

      <dl className="mt-8 grid gap-x-6 gap-y-3 border-t border-ink/25 pt-4 sm:grid-cols-2">
        {[
          ['Disciplines', 'Essays · Culture · Editorial · Copy'],
          ['Currently', 'Open for commissions'],
          ['Based', site.location],
          ['Contact', site.contact],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="meta text-[8px] opacity-55">{k}</dt>
            <dd className="mt-1 text-[13.5px] leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
