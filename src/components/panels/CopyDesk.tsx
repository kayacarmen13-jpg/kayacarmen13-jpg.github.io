 
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  type: string;
  status: string;
  coverLine: string;
};

const projects: Project[] = [
  {
    number: '01',
    name: 'BORNTOSTANDOUT',
    category: 'BEAUTY / FRAGRANCE',
    description: 'A homepage manifesto for a fragrance house that refuses to blend in.',
    type: 'Brand voice · Homepage copy · Positioning',
    status: 'IN PROGRESS',
    coverLine: 'YOUR SCENT. YOUR RULES.',
  },
  {
    number: '02',
    name: 'A study in desire',
    category: 'BEAUTY / SKINCARE',
    description: 'A product page built around ritual, texture, and the language of skincare.',
    type: 'Product descriptions · Product page',
    status: 'CONCEPT',
    coverLine: 'THE BEAUTY OF WANTING.',
  },
  {
    number: '03',
    name: 'Dressed like yourself',
    category: 'FASHION / BRAND IDENTITY',
    description: 'Finding a distinctive voice for an independent fashion label.',
    type: 'Brand story · Website copy',
    status: 'CONCEPT',
    coverLine: 'GET DRESSED. BE SOMEBODY.',
  },
  {
    number: '04',
    name: 'Somewhere to disappear',
    category: 'HOSPITALITY / TRAVEL',
    description: 'Website copy for a fictional boutique hotel with a sense of place.',
    type: 'Homepage · Experience descriptions',
    status: 'CONCEPT',
    coverLine: 'CHECK IN. DISAPPEAR.',
  },
  {
    number: '05',
    name: 'A publication of its own',
    category: 'CULTURE / PUBLISHING',
    description: 'Making an independent publication feel like a world readers want to enter.',
    type: 'Brand voice · Subscription landing page',
    status: 'CONCEPT',
    coverLine: 'SOMETHING TO READ.',
  },
  {
    number: '06',
    name: 'GIRLS IN THE AFTERNOON',
    category: 'FASHION / EDITORIAL',
    description: 'A speculative fashion magazine about clothes, identity, youth, and being seen.',
    type: 'Editorial concept · Features · Art direction',
    status: 'IN DEVELOPMENT',
    coverLine: 'A LITTLE OVERDRESSED.',
  },
];

const beforeCopy = [
  'Most people go through life on autopilot following rules they never agreed to, trying to fit into boxes they never chose. We’re taught to stay in line, to be “normal.” But think about it who decided what normal even means? At BORNTOSTANDOUT, we don’t buy into this. Comfort is overrated.',
  'Sure, it’s nice to feel “safe,” but safety becomes a cage when it stops you from being yourself.',
  'We’re here for the misfits, the rebels, the rule-breakers the ones who get a thrill from coloring outside the boundaries. We celebrate that spark, that curiosity, and we bottle it literally. We believe in asking questions. We believe in doing things differently. We believe in you.',
];

function CopyDeskStyles() {
  return (
    <style>{`
      @font-face {
        font-family: "Portfolio Caslon";
        src: url("/fonts/Adobe Caslon Regular.otf") format("opentype");
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }
      @font-face {
        font-family: "Portfolio Caslon";
        src: url("/fonts/Adobe Caslon Italic.otf") format("opentype");
        font-style: italic;
        font-weight: 400;
        font-display: swap;
      }
      @font-face {
        font-family: "Portfolio Arial Narrow";
        src: url("/fonts/Arial%20Narrow.ttf") format("truetype");
        font-style: normal;
        font-weight: 400;
        font-display: swap;
      }
      @font-face {
        font-family: "Portfolio Arial Narrow";
        src: url("/fonts/Arial%20Narrow%20Bold.ttf") format("truetype");
        font-style: normal;
        font-weight: 700;
        font-display: swap;
      }
      .copydesk {
        font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
      }
      .copydesk .copydesk-highlight {
        display: inline;
        padding: .025em .22em .075em;
        border-radius: .42em;
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
        color: #171717;
      }
      .copydesk .copydesk-pink { background: #f6dce9; }
      .copydesk .copydesk-lavender { background: #e9e3f5; }
      .copydesk .copydesk-butter { background: #f7edc9; }
      .copydesk .copydesk-blue { background: #dceaf3; }
      .copydesk .copydesk-caslon {
        font-family: "Portfolio Caslon", Georgia, serif;
        font-style: italic;
        font-weight: 400;
        letter-spacing: -.035em;
      }
      .copydesk .copydesk-intro {
        font-size: 19px;
        line-height: 1.65;
        letter-spacing: .005em;
      }
    `}</style>
  );
}

function Label({ children }: { children: ReactNode }) {
  const text = String(children);
  const sentenceCase = text.charAt(0) + text.slice(1).toLowerCase();

  return (
    <p className="font-chopin text-[20px] leading-none text-black">
      {sentenceCase}
    </p>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mb-7 text-[10px] font-bold uppercase tracking-[0.12em] transition-opacity hover:opacity-45"
    >
      ← Back to the magazine
    </button>
  );
}

function CoverArt({ number }: { number: string }) {
  const shared =
    'relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden border border-black/10 p-3 sm:p-4';

  if (number !== '01') {
    return (
      <div className={`${shared} bg-[radial-gradient(ellipse_at_20%_10%,#fffafd_0%,transparent_55%),linear-gradient(145deg,#f9e8f0_0%,#eee8f6_52%,#e8f1f3_100%)] text-[#795c70]`}>
        <div className="flex justify-between text-[8px] font-bold uppercase tracking-[0.16em]">
          <span>COMING SOON</span>
          <span>✳</span>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <p className="text-[clamp(25px,5vw,43px)] font-black uppercase leading-[0.82] tracking-[-0.09em]">
            COMING
            <br />
            SOON
          </p>
          <span className="text-[8px] font-bold uppercase tracking-[0.2em] opacity-70">
            COMING SOON · COMING SOON
          </span>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em]">
          COMING SOON
        </p>
      </div>
    );
  }

  if (number === '01') {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden border border-black/10 bg-white">
        <img
          src="/webcopy/BORN%20TO%20STAND%20OUT.png"
          alt="BORNTOSTANDOUT editorial cover"
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  if (number === '02') {
    return (
      <div className={`${shared} bg-[#d8d6cf] text-black`}>
        <div className="flex justify-between text-[8px] font-bold uppercase">
          <span>BEAUTY NOTES</span>
          <span>002</span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative flex h-32 w-24 rotate-[-8deg] items-center justify-center border border-black/50 bg-[#efede7] shadow-[12px_12px_0_rgba(0,0,0,0.12)]">
            <div className="h-20 w-12 rounded-t-full border border-black/50 bg-[#c8c2b5]" />
            <div className="absolute bottom-5 text-[7px] font-bold uppercase">
              STUDY 02
            </div>
          </div>
        </div>
        <p className="text-[clamp(22px,4vw,36px)] font-black uppercase leading-[0.85] tracking-[-0.08em]">
          A STUDY
          <br />
          IN DESIRE.
        </p>
      </div>
    );
  }

  if (number === '03') {
    return (
      <div className={`${shared} bg-[#efeee9] text-black`}>
        <div className="flex justify-between text-[8px] font-bold uppercase">
          <span>STYLE / IDENTITY</span>
          <span>003</span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="relative h-36 w-28 -rotate-3 border border-black/20 bg-[#b9b8b1]">
            <div className="absolute left-1/2 top-5 h-14 w-12 -translate-x-1/2 rounded-t-full bg-[#e9e7df]" />
            <div className="absolute bottom-0 left-1/2 h-20 w-20 -translate-x-1/2 bg-[#555650]" />
          </div>
        </div>
        <p className="text-[clamp(24px,5vw,42px)] font-black uppercase leading-[0.8] tracking-[-0.09em]">
          DRESSED
          <br />
          LIKE
          <br />
          YOURSELF.
        </p>
      </div>
    );
  }

  if (number === '04') {
    return (
      <div className={`${shared} bg-[#c8c7bf] text-black`}>
        <div className="flex justify-between text-[8px] font-bold uppercase">
          <span>TRAVEL / ELSEWHERE</span>
          <span>004</span>
        </div>
        <div className="relative flex flex-1 items-center justify-center">
          <div className="h-28 w-24 border border-black/40 bg-[#e5e2d9]">
            <div className="m-3 h-16 border border-black/40 bg-[#b2b0a5]" />
            <div className="mx-3 h-2 bg-black/20" />
          </div>
          <span className="absolute right-1 top-1/2 -rotate-90 text-[8px] font-bold uppercase tracking-[0.2em]">
            ROOM SERVICE
          </span>
        </div>
        <p className="text-[clamp(24px,5vw,42px)] font-black uppercase leading-[0.8] tracking-[-0.09em]">
          SOMEWHERE
          <br />
          TO
          <br />
          DISAPPEAR.
        </p>
      </div>
    );
  }

  if (number === '05') {
    return (
      <div className={`${shared} bg-[#e5e4df] text-black`}>
        <div className="flex justify-between text-[8px] font-bold uppercase">
          <span>PRINT IS NOT DEAD</span>
          <span>005</span>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <p className="text-center text-[clamp(30px,6vw,56px)] font-black uppercase leading-[0.73] tracking-[-0.12em]">
            READ
            <br />
            THIS
            <br />
            THING.
          </p>
        </div>
        <div className="border-t border-black pt-2 text-[8px] font-bold uppercase tracking-[0.1em]">
          A PUBLICATION OF ITS OWN
        </div>
      </div>
    );
  }

  return (
    <div className={`${shared} bg-[#d5d3cc] text-black`}>
      <div className="flex justify-between text-[8px] font-bold uppercase">
        <span>GIRLS / ISSUE 001</span>
        <span>006</span>
      </div>
      <div className="relative flex flex-1 items-center justify-center">
        <div className="absolute left-2 top-4 h-28 w-20 rotate-[-9deg] bg-[#aaa9a1]" />
        <div className="absolute right-3 top-8 h-32 w-20 rotate-[8deg] bg-[#bdbbb3]" />
        <p className="relative z-10 text-center text-[clamp(32px,7vw,65px)] font-black uppercase leading-[0.75] tracking-[-0.12em]">
          GIRLS
          <br />
          IN THE
          <br />
          AFTER
          <br />
          NOON.
        </p>
      </div>
      <p className="text-[8px] font-bold uppercase tracking-[0.1em]">
        CLOTHES / CRUSHES / CULTURE
      </p>
    </div>
  );
}

function OriginalCopy() {
  return (
    <div className="space-y-6 text-[18px] font-medium leading-[1.65] tracking-[-0.015em] text-black/65 sm:text-[19px]">
      {beforeCopy.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );
}

function RewrittenCopy() {
  return (
    <div className="space-y-6 text-[18px] font-medium leading-[1.65] tracking-[-0.015em] text-black sm:text-[19px]">
      <p>
        Many people go through life adopting rules they never questioned.
        They squeeze themselves into{' '}
        <mark className="copydesk-highlight copydesk-pink">
          suffocating boxes
        </mark>{' '}
        they had no say in choosing. We’re taught to not push
        boundaries, to be “normal”. But who decides what “normal” even means?
      </p>

      <p>
        At BORNTOSTANDOUT, we don’t buy into this. Some like to play it safe,
        but{' '}
        <mark className="copydesk-highlight copydesk-blue">
          safety becomes a cage
        </mark>{' '}
        when it prevents you from being yourself.
      </p>

      <p>
        We make perfumes for{' '}
        <mark className="copydesk-highlight copydesk-pink">
          misfits, rebels, and rule-breakers
        </mark>
        . The ones who get a thrill from coloring outside the boundaries.
        We celebrate you for keeping that spark alive.
      </p>

      <p>
        <mark className="copydesk-highlight copydesk-lavender">
          It’s hard to find a scent that captures your essence
        </mark>{' '}
        when brands pander to the masses.
      </p>

      <p className="text-[21px] font-medium leading-[1.4] tracking-[-0.025em]">
        You were born to stand out from the crowd. Your perfume should be{' '}
        <mark className="copydesk-highlight copydesk-butter">
          BORNTOSTANDOUT
        </mark>{' '}
        too.
      </p>
    </div>
  );
}

function BornToStandOutPage() {
  return (
    <>
      <div className="mb-7 aspect-[16/5] w-full overflow-hidden bg-[#f4f2ee]">
        <img
          src="/webcopy/BORN%20TO%20STAND%20OUT.png"
          alt="BORNTOSTANDOUT campaign artwork"
          className="h-full w-full object-cover object-center"
        />
      </div>

      <header className="mb-9">
        <h1 className="text-[clamp(25px,3.5vw,38px)] font-bold leading-none tracking-[-0.045em] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]">
          REBELLIOUS PERFUME BRAND
        </h1>
        <p className="mt-2 font-chopin text-[21px] text-black">
          Beauty / Fragrance
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-2 md:gap-9">
        <section className="min-w-0">
          <h2 className="mb-5 text-[13px] font-bold uppercase tracking-[0.04em]">
            Original copy
          </h2>
          <OriginalCopy />
        </section>

        <section className="min-w-0">
          <h2 className="mb-5 text-[13px] font-bold uppercase tracking-[0.04em]">
            Re-write
          </h2>
          <RewrittenCopy />
        </section>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="font-chopin text-[19px] text-black">
          A note on the highlights
        </span>

        {[
          ['#f8e4ed', 'Language'],
          ['#dce9fa', 'Clarity'],
          ['#e7e4f8', 'Specificity'],
          ['#dcefe2', 'Brand connection'],
        ].map(([color, label]) => (
          <span key={label} className="flex items-center gap-2 text-[13px]">
            <span
              className="h-3 w-3"
              style={{ backgroundColor: color }}
            />
            {label}
          </span>
        ))}
      </div>
    </>
  );
}

function ConceptPage({ project }: { project: Project }) {
  if (project.number === '06') {
    return (
      <div className="space-y-9">
        <section>
          <Label>THE EDITORIAL IDEA</Label>
          <h2 className="mt-5 max-w-xl text-4xl font-black uppercase leading-[0.85] tracking-[-0.08em] sm:text-6xl">
            A LITTLE
            <br />
            OVERDRESSED.
            <br />
            A LITTLE
            <br />
            UNDERPREPARED.
            <br />
            COMPLETELY
            <br />
            YOURSELF.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.8]">
            An independent fashion magazine built around the everyday theatre
            of getting dressed. Candid, conversational, visually immediate,
            and interested in the people wearing the clothes as much as the
            clothes themselves.
          </p>
        </section>

        <section className="grid gap-8 sm:grid-cols-2">
          <div>
            <Label>THE VOICE</Label>
            <p className="mt-4 text-[14px] leading-[1.8]">
              Personal without being confessional. Funny without performing
              irony. Smart without sounding like it knows it's smart. The tone
              should feel like a conversation with someone whose taste you
              trust.
            </p>
          </div>
          <div>
            <Label>THE VISUAL WORLD</Label>
            <p className="mt-4 text-[14px] leading-[1.8]">
              Direct flash, imperfect framing, big typography, spontaneous
              portraits, and layouts that feel collected rather than
              overproduced. An independent magazine with a point of view.
            </p>
          </div>
        </section>

        <section>
          <Label>PROPOSED FEATURE / 001</Label>
          <h2 className="mt-5 text-[clamp(40px,9vw,86px)] font-black uppercase leading-[0.8] tracking-[-0.09em]">
            THE OUTFIT
            <br />
            IS THE
            <br />
            EASY PART.
          </h2>
          <p className="mt-6 max-w-xl text-[15px] leading-[1.8]">
            Getting dressed is easy. Deciding who you're going to be that day
            is a little more complicated. An essay about clothes,
            self-invention, and the strange intimacy of being seen.
          </p>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section>
        <Label>{project.category}</Label>
        <h2 className="mt-5 max-w-2xl text-[clamp(38px,7vw,72px)] font-medium leading-[0.95] tracking-[-0.06em]">
          {project.coverLine}
        </h2>
        <p className="mt-6 max-w-xl text-[15px] leading-[1.8]">
          {project.description}
        </p>
      </section>

      <p className="font-chopin text-[20px] text-black">
        A speculative creative direction
      </p>
    </div>
  );
}

export default function CopyDesk() {
  const [selected, setSelected] = useState<string | null>(null);

  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scrollContainer = pageRef.current?.parentElement;
    if (!scrollContainer) return;

    scrollContainer.scrollTop = 0;
    const frame = requestAnimationFrame(() => {
      scrollContainer.scrollTop = 0;
    });

    return () => cancelAnimationFrame(frame);
  }, [selected]);

  const project = projects.find((item) => item.number === selected);
  if (project) {
    return (
      <div ref={pageRef} className="copydesk min-h-full bg-white text-black">
        <CopyDeskStyles />
        <div className="px-5 py-6 sm:px-9 sm:py-8 lg:px-12">
          <BackButton onClick={() => setSelected(null)} />

          {project.number === '01' ? (
            <BornToStandOutPage />
          ) : (
            <>
              <header className="mb-9">
                <h1 className="text-[clamp(36px,6vw,68px)] font-medium leading-[0.98] tracking-[-0.055em] [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]">
                  {project.name}
                </h1>
                <p className="mt-3 font-chopin text-[21px] text-black">
                  {project.category.charAt(0) +
                    project.category.slice(1).toLowerCase()}
                </p>
              </header>
              <ConceptPage project={project} />
            </>
          )}

          <footer className="mt-12 py-5">
            <Label>END OF ISSUE / KC</Label>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div ref={pageRef} className="copydesk min-h-full bg-white text-black">
        <CopyDeskStyles />
      <header className="flex items-center justify-between gap-4 px-6 py-4 sm:px-10">
  <div className="shrink-0 text-[10px] font-bold uppercase tracking-[0.12em]">
    WEB & EDITORIAL
  </div>

  <p className="whitespace-nowrap font-chopin text-[clamp(15px,2vw,22px)] leading-none text-black">
    Fashion · Beauty · Culture · Everything else
  </p>
</header>


<section className="px-6 pb-4 pt-8 sm:px-10 sm:pb-5 sm:pt-10">
  

  <h1 className="mt-0 max-w-5xl text-[clamp(38px,6.5vw,76px)] font-bold leading-[1.08] tracking-normal [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]">
    I wish I could write for
    <br className="hidden sm:block" />
    American Apparel.
  </h1>

  <p className="copydesk-intro mt-5 w-full">
    Welcome to the editorial archive. Brand voice, web copy, fashion, beauty,
    and other matters of personal taste.
  </p>
</section>


      <div className="px-6 py-3 sm:px-10">
        <div className="flex items-center justify-between gap-3">
        
          <span className="text-[9px] font-bold uppercase tracking-[0.12em]">
            SELECT A COVER TO OPEN ↗
          </span>
        </div>
      </div>

      <section className="grid grid-cols-2 gap-x-3 gap-y-7 px-5 py-8 sm:gap-x-6 sm:gap-y-10 sm:px-10 sm:py-10">
        
{projects.map((project) => {
  const comingSoon = project.number !== '01';

  return (
    <button
      key={project.number}
      onClick={(event) => {
        if (!comingSoon) {
          event.currentTarget.blur();
          const scrollContainer = pageRef.current?.parentElement;
          if (scrollContainer) scrollContainer.scrollTop = 0;
          setSelected(project.number);
        }
      }}
      disabled={comingSoon}
      className={`group min-w-0 text-left ${
        comingSoon ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      <div
        className={`relative transition-transform duration-200 ${
          comingSoon ? '' : 'group-hover:-translate-y-1'
        }`}
      >
        <CoverArt number={project.number} />

        {comingSoon && (
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.35),transparent_65%)]" />
        )}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2">
        <Label>NO. {project.number}</Label>
        <span className="text-[9px] font-bold uppercase tracking-[0.1em] opacity-40">
          {comingSoon ? 'COMING SOON' : '↗ OPEN'}
        </span>
      </div>

      {!comingSoon && (
        <>
          <h2 className="mt-2 text-[clamp(17px,3vw,25px)] font-black uppercase leading-[0.9] tracking-[-0.065em]">
            {project.name}
          </h2>
          <p className="mt-2 font-chopin text-[24px] text-black">
            {project.category.charAt(0) +
              project.category.slice(1).toLowerCase()}
          </p>
        </>
      )}
    </button>
  );
})}

      </section>

      <footer className="px-6 py-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <p className="text-[clamp(30px,6vw,58px)] font-black uppercase leading-[0.8] tracking-[-0.085em]">
            THAT'S
            <br />
            ALL FOR NOW.
          </p>
          <div className="text-right">
            <Label>WORDS BY KAYA CARMEN</Label>
            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.1em]">
              Montréal / Canada
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
