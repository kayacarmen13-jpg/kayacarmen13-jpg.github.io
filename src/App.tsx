import { useEffect, useState } from 'react';
import { issues, site } from './content';
import Ornament from './components/Ornament';
import Terminal from './components/Terminal';

type View = 'boot' | 'writing' | 'about';

const link =
  'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper';

function Stripes() {
  return (
    <div
      aria-hidden="true"
      className="h-[13px] min-w-3 flex-1 bg-[repeating-linear-gradient(to_bottom,currentColor_0px,currentColor_1px,transparent_1px,transparent_3px)]"
    />
  );
}

function WindowBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-ink px-3 py-2">
      <span aria-hidden="true" className="h-2.5 w-2.5 border border-ink" />
      <Stripes />
      <span className="meta shrink-0 text-[10px] tracking-[0.14em]">{title}</span>
      <Stripes />
    </div>
  );
}

/* ---------------------------------------------------------------- Magazine */

function Magazine({ index, onBack }: { index: number; onBack: () => void }) {
  const [page, setPage] = useState(0);
  const item = issues[index];
  const total = 3;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setPage((p) => Math.min(total - 1, p + 1));
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(0, p - 1));
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  const kickers = ['A NOTE BEFORE WE BEGIN', 'THE ESSAY', 'COLOPHON'];
  const headings = [item.subtitle, 'The things we know by feeling.', 'Made of words. Still human.'];

  return (
    <section className="mx-auto w-full max-w-5xl border border-ink bg-paper shadow-[7px_7px_0_#243b83]">
      <WindowBar title={`reading_room — issue_0${index + 1}`} />

      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/60 px-5 py-2.5">
        <button onClick={onBack} className={`${link} meta text-[10px] underline underline-offset-4`}>
          ← Back to the shelf
        </button>
        <span className="meta text-[10px] opacity-70">Concept editorial · sample copy</span>
      </div>

      <div key={page} className="grid min-h-[520px] animate-page-in md:grid-cols-2">
        {/* Plate — the coloured side */}
        <div
          className="flex flex-col justify-between p-7 text-paper md:p-12"
          style={{ backgroundColor: item.plate }}
        >
          <p className="meta text-[10px] opacity-80">
            {item.category} — {site.name}
          </p>

          {page === 0 && (
            <>
              <Ornament className="mx-auto my-8 h-44 w-44 opacity-90 md:h-52 md:w-52" />
              <h2 className="display text-[clamp(38px,4.2vw,58px)]">{item.title}</h2>
            </>
          )}
          {page === 1 && (
            <blockquote className="italic-display my-10 text-[clamp(34px,3.8vw,52px)] leading-[1.05]">
              “{item.quote}”
            </blockquote>
          )}
          {page === 2 && (
            <blockquote className="italic-display my-10 text-[clamp(34px,3.8vw,52px)] leading-[1.05]">
              “A small proof of being here.”
            </blockquote>
          )}

          <p className="meta mt-8 text-[10px] opacity-80">Words with a pulse.</p>
        </div>

        {/* Paper — the reading side */}
        <div className="flex flex-col justify-between border-t border-ink/25 bg-[linear-gradient(90deg,rgba(36,59,131,0.06),transparent_9%)] p-7 md:border-l md:border-t-0 md:p-12">
          <div className="flex items-baseline justify-between">
            <span className="meta text-[10px] opacity-70">
              0{page * 2 + 1} / 0{total * 2}
            </span>
            <span className="meta text-[10px] opacity-50">{site.name}</span>
          </div>

          <div className="my-8">
            <p className="meta mb-4 text-[10px] opacity-70">{kickers[page]}</p>
            <h3 className="display mb-6 text-[clamp(30px,3vw,42px)] leading-[1.02]">
              {headings[page]}
            </h3>
            <div className={page === 2 ? 'prose-editorial text-[15px] opacity-80' : 'prose-editorial'}>
              <p>{item.essay[page]}</p>
            </div>
          </div>

          <p className="meta text-[10px] opacity-60">
            {site.name} / Selected writing
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-ink px-5 py-2.5">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => p - 1)}
          className={`${link} meta text-[10px] disabled:cursor-not-allowed disabled:opacity-30`}
        >
          ← Previous
        </button>
        <span className="meta text-[10px] opacity-70">
          Spread {page + 1} of {total}
        </span>
        <button
          disabled={page === total - 1}
          onClick={() => setPage((p) => p + 1)}
          className={`${link} meta text-[10px] disabled:cursor-not-allowed disabled:opacity-30`}
        >
          Next →
        </button>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- App */

export default function App() {
  const [view, setView] = useState<View>('boot');
  const [issue, setIssue] = useState<number | null>(null);
  const [texture, setTexture] = useState(true);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  const go = (next: View) => {
    setView(next);
    setIssue(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="grain relative min-h-screen overflow-x-hidden bg-bone text-ink">
      {/* ---------------- Masthead ---------------- */}
      <header className="relative z-10 flex min-h-[62px] flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-ink bg-paper px-5 py-2 md:px-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 md:gap-9">
          <button
            onClick={() => go('boot')}
            aria-label={`${site.name} home`}
            className={`${link} display shrink-0 text-[22px] tracking-[-0.01em]`}
          >
            {site.mark}
          </button>
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-4 gap-y-1 md:gap-8">
            {(
              [
                ['boot', 'The beginning'],
                ['writing', 'Selected writing'],
                ['about', 'The human'],
              ] as [View, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => go(key)}
                aria-current={view === key ? 'page' : undefined}
                className={`${link} meta whitespace-nowrap text-[10px] transition-opacity hover:opacity-60 ${
                  view === key ? 'underline underline-offset-4' : 'opacity-80'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
        <span className="meta hidden text-[10px] opacity-70 lg:block">
          {now.toLocaleDateString('en', { weekday: 'short' })} —{' '}
          {now.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </header>

      <main className="relative z-10 mx-auto max-w-[1560px] px-5 pb-10 pt-6 md:px-12">
        {/* ---------------- Running head ---------------- */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-ink/40 pb-3">
          <span className="meta text-[9px] opacity-80">{site.domain}</span>
          <span className="meta hidden text-[9px] opacity-60 sm:block">{site.tagline}</span>
          <span className="meta text-[9px] opacity-80">{site.volume}</span>
        </div>

        {/* ================= BOOT ================= */}
        {view === 'boot' && (
          <>
            <div className="mb-6 flex items-end justify-between gap-8">
              <div>
                <p className="meta mb-3 text-[10px] tracking-[0.18em] opacity-70">
                  A connection is being made
                </p>
                <h1 className="display text-[clamp(44px,5.4vw,80px)]">
                  Is anyone <span className="italic-display">there?</span>
                </h1>
              </div>
              <p className="meta hidden max-w-[220px] pb-2 text-right text-[9px] leading-[2] opacity-60 md:block">
                A writer at the intersection
                <br />
                of the tender &amp; the strange
              </p>
            </div>

            <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,760px)_1fr]">
              {/* Left rail */}
              <aside className="hidden self-center lg:block">
                <Ornament className="-ml-4 mb-5 h-40 w-40 opacity-80" />
                <p className="meta text-[9px] leading-[2] opacity-60">
                  Fig. 01
                  <br />
                  The soul in
                  <br />
                  the machine
                </p>
                <div className="my-7 h-14 w-px bg-ink/40" />
                <p className="italic-display max-w-[9em] text-[26px] leading-[1.05]">
                  Something pretty.
                  <br />
                  Something mortal.
                </p>
              </aside>

              {/* The machine */}
              <div className="relative mx-auto w-full max-w-[760px]">
                <div
                  className="relative rounded-[26px_26px_20px_20px] border border-[#b3b0a0] bg-[linear-gradient(135deg,#f6f2e8_0%,#e2ded0_45%,#cecbbb_100%)] p-4 pb-3 sm:p-6 sm:pb-4"
                  style={{
                    boxShadow:
                      '3px 9px 0 #b7b5a6, 8px 22px 35px rgba(40,54,92,0.16), inset 2px 2px 2px #fff',
                  }}
                >
                  <div className="rounded-[40px_40px_34px_34px] bg-[#a8a99c] p-[6px]" style={{ boxShadow: 'inset 2px 3px 8px #555b61' }}>
                    <div
                      className={`crt h-[400px] overflow-hidden rounded-[34px_34px_28px_28px] border-[3px] border-[#162855] sm:h-[430px] ${
                        texture ? '' : 'crt--flat'
                      }`}
                    >
                      <Terminal onContinue={() => go('writing')} />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between px-2">
                    <span className="display text-[20px] text-[#4e5449]">
                      {site.name}{' '}
                      <span className="meta ml-1.5 text-[8px] tracking-[0.14em] opacity-70">
                        Personal computer
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#5d7047]"
                      style={{ boxShadow: '0 0 6px #7d9f58' }}
                    />
                  </div>
                </div>

                {/* Stem + foot */}
                <div
                  aria-hidden="true"
                  className="mx-auto h-6 w-[36%] bg-[linear-gradient(90deg,#b2b0a1,#dedbce_20%,#dedbce_80%,#b2b0a1)]"
                />
                <div
                  aria-hidden="true"
                  className="mx-auto h-3.5 w-[52%] rounded-t-[40%] rounded-b-md border border-[#b2b0a1] bg-[#d5d2c3]"
                />
              </div>

              {/* Right rail */}
              <aside className="hidden pl-8 lg:block">
                <p className="meta text-[9px] leading-[2] opacity-60">
                  A small experiment
                  <br />
                  in being human
                </p>
                <div className="my-5 h-px w-9 bg-ink/50" />
                <p className="text-[15px] leading-[1.9]">
                  No password.
                  <br />
                  No right answer.
                  <br />
                  Just a pulse.
                </p>
                <p className="italic-display mt-14 text-[25px] leading-[1.1]">
                  You’re here.
                  <br />
                  That’s a start.
                </p>
              </aside>
            </div>

            <div className="mx-auto mt-7 flex max-w-[760px] flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setTexture((v) => !v)}
                aria-pressed={texture}
                className={`${link} meta text-[9px] opacity-70 transition-opacity hover:opacity-100`}
              >
                [{texture ? '×' : ' '}] Analog texture
              </button>
              <button
                onClick={() => go('writing')}
                className={`${link} meta text-[9px] underline underline-offset-4 opacity-70 transition-opacity hover:opacity-100`}
              >
                Skip the existential crisis ↗
              </button>
            </div>
          </>
        )}

        {/* ================= WRITING ================= */}
        {view === 'writing' &&
          (issue !== null ? (
            <Magazine index={issue} onBack={() => setIssue(null)} />
          ) : (
            <section className="border border-ink bg-paper shadow-[6px_6px_0_#243b83]">
              <WindowBar title="kaya_carmen — selected_writing" />
              <div className="p-6 md:p-11">
                <p className="meta text-[10px] opacity-70">01 / The reading room</p>
                <h1 className="display my-6 text-[clamp(46px,7vw,104px)]">
                  Pretty words.
                  <br />
                  <span className="italic-display">Real innards.</span>
                </h1>
                <p className="prose-editorial max-w-[30em] text-[16px]">
                  Essays, editorial, and other evidence of being alive.
                  <br />
                  Pick up an issue. Stay a little while.
                </p>

                <div className="mt-10 grid gap-8 md:grid-cols-3">
                  {issues.map((item, i) => (
                    <button
                      key={item.title}
                      onClick={() => setIssue(i)}
                      className={`${link} group min-w-0 text-left`}
                    >
                      <div
                        className="flex min-h-[340px] flex-col justify-between border border-ink p-6 text-paper shadow-[4px_4px_0_#b9bcbd] transition-transform duration-300 group-hover:-translate-y-2 motion-reduce:transition-none"
                        style={{ backgroundColor: item.plate }}
                      >
                        <span className="meta text-[9px] opacity-80">{item.category}</span>
                        <Ornament className="mx-auto my-6 h-36 w-36 opacity-90" />
                        <h2 className="display text-[clamp(30px,2.6vw,40px)] leading-[0.98]">
                          {item.title}
                        </h2>
                        <span className="meta mt-6 border-t border-paper/50 pt-3 text-[9px] opacity-80">
                          {site.name} · Concept issue
                        </span>
                      </div>
                      <span className="meta mt-4 flex items-center justify-between text-[10px]">
                        <span>Open magazine</span>
                        <span aria-hidden="true">↗</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          ))}

        {/* ================= ABOUT ================= */}
        {view === 'about' && (
          <section className="mx-auto max-w-5xl border border-ink bg-paper shadow-[6px_6px_0_#243b83]">
            <WindowBar title="the_person_at_the_keyboard" />
            <div className="grid gap-10 p-7 md:grid-cols-[1.6fr_1fr] md:p-14">
              <div>
                <p className="meta text-[10px] opacity-70">02 / The human</p>
                <h1 className="display my-7 text-[clamp(40px,5vw,62px)]">
                  A soft thing.
                  <br />
                  In a hard world.
                </h1>
                <div className="prose-editorial">
                  <p>
                    I’m {site.name}. A writer drawn to the beautiful and the unsettling, the
                    ordinary and the divine. This is a home for words with a point of view — and a
                    pulse.
                  </p>
                  <p>
                    I write essays, culture pieces, editorial, and copy that sounds like a person
                    wrote it. Because one did.
                  </p>
                </div>
                <p className="meta mt-8 text-[10px] leading-[2] opacity-70">
                  Essays · Culture · Editorial
                  <br />
                  Made slowly. Felt deeply.
                </p>
              </div>

              <div className="flex flex-col justify-center border-t border-ink/40 pt-8 md:border-l md:border-t-0 md:pl-10">
                <Ornament className="h-32 w-32 opacity-80" />
                <h2 className="italic-display mt-6 text-[clamp(30px,3vw,42px)] leading-[1.05]">
                  Something on
                  <br />
                  your mind?
                </h2>
                <p className="mt-5 text-[15px] leading-[1.9]">
                  A commission, a collaboration, a good book.
                  <br />
                  My inbox is open.
                </p>
                <a
                  href={`mailto:${site.contact}`}
                  className={`${link} meta mt-6 inline-block text-[10px] underline underline-offset-4`}
                >
                  {site.contact}
                </a>
                <button
                  onClick={() => go('writing')}
                  className={`${link} meta mt-8 self-start text-[10px] underline underline-offset-4 opacity-70`}
                >
                  Read something human ↗
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ---------------- Colophon ---------------- */}
        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink/40 pt-5">
          <span className="meta text-[9px] opacity-70">
            © {now.getFullYear()} {site.name}
          </span>
          <span className="meta hidden text-[9px] opacity-50 sm:block">{site.footer[0]}</span>
          <span className="meta text-[9px] opacity-70">{site.footer[1]}</span>
        </footer>
      </main>
    </div>
  );
}
