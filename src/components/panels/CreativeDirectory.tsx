import { useState } from 'react';

type Props = { onOpen: (id: string) => void; onBack?: () => void };

const essays = [
  'Faith Does Not Require Sanitization.',
  'The Piano Teacher’s Bataillean Cousin.',
  'The Rotten Sweetness of HBO’s “Sharp Objects”',
  'Eastern European Folklore, Death, and Perfume',
];

export default function CreativeDirectory({ onOpen }: Props) {
  const [activeTab, setActiveTab] = useState<'writing' | 'alpine'>('writing');

  return (
    <main className="creative-page">
      <style>{`
        @font-face {
          font-family: "Portfolio Arial Narrow";
          src: url("/fonts/Arial%20Narrow.ttf") format("truetype");
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        .creative-page {
          overflow-x: clip;
          min-height: 100%;
          padding: 16px clamp(20px, 4vw, 42px) 32px;
          background: #fbfaf7;
          color: #191617;
          font-family: Arial, Helvetica, sans-serif;
        }
        .creative-page * { box-sizing: border-box; }

        .creative-page__topline {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid #d8cdcf;
          font: 700 9px/1.4 Arial, sans-serif;
          letter-spacing: .13em;
        }

        .creative-page__navigation {
          display: flex;
          gap: 27px;
          align-items: flex-start;
          padding: 19px 0 20px;
        }
        .creative-page__folder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          width: 104px;
          padding: 5px;
          border: 1px solid transparent;
          border-radius: 5px;
          background: transparent;
          color: #21191d;
          cursor: pointer;
          transition: background .18s ease, transform .18s ease;
        }
        .creative-page__folder:hover {
          background: #f8e5ed;
          transform: translateY(-2px);
        }
        .creative-page__folder img {
          width: 76px;
          height: 55px;
          object-fit: contain;
          filter: drop-shadow(0 3px 3px rgba(90, 44, 66, .13));
        }
        .creative-page__folder span {
          font: 700 9px/1.35 Arial, sans-serif;
          letter-spacing: .055em;
          text-align: center;
        }
        .creative-page__folder small {
          color: #89777e;
          font: 8px/1.3 Arial, sans-serif;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .creative-page__hero {
          padding: 19px 0 25px;
          border-top: 1px solid #d8cdcf;
        }
        .creative-page__eyebrow,
        .creative-page__section-label {
          margin: 0;
          font: 700 9px/1.5 Arial, sans-serif;
          letter-spacing: .15em;
          text-transform: uppercase;
        }
        .creative-page__headline {
          max-width: 620px;
          margin: 0 0 15px;
          font: 700 clamp(38px, 6.5vw, 64px)/.94 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.075em;
        }
        .creative-page__headline em {
          color: #cf8eaa;
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
        }
        .creative-page__intro {
          width: 100%;
          max-width: none;
          margin: 0;
          color: #393336;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 20px;
          line-height: 1.55;
          letter-spacing: .005em;
          font-weight: 400;
        }
        .creative-page__highlight {
          display: inline;
          padding: .025em .22em .075em;
          border-radius: .42em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }
        .creative-page__highlight-pink { background: #f6dce9; }
        .creative-page__highlight-lavender { background: #e9e3f5; }
        .creative-page__highlight-butter { background: #f7edc9; }
        .creative-page__highlight-blue { background: #dceaf3; }
        .creative-page__intro strong {
          color: #171315;
          font-weight: 700;
        }

        .creative-page__work {
          padding-top: 20px;
          border-top: 1px solid #d8cdcf;
        }
        .creative-page__section-head {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 12px;
        }
        .creative-page__section-note {
          color: #88787d;
          font: 8px/1.4 Arial, sans-serif;
          letter-spacing: .09em;
          text-align: right;
          text-transform: uppercase;
        }
        .creative-page__tabs {
          display: flex;
          align-items: flex-end;
          gap: 5px;
          margin: 24px 0 0;
          border-bottom: 1px solid #d9c7cf;
        }

        .creative-page__tab {
          position: relative;
          padding: 12px 17px 11px;
          border: 1px solid #d9c7cf;
          border-bottom: 0;
          border-radius: 8px 8px 0 0;
          background: linear-gradient(180deg, #f5e9ee 0%, #eddee5 100%);
          color: #806b75;
          cursor: pointer;
          font: 700 9px/1.2 "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          letter-spacing: .10em;
          text-transform: uppercase;
          transition: background 180ms ease, color 180ms ease;
        }

        .creative-page__tab[aria-selected="true"] {
          z-index: 2;
          margin-bottom: -1px;
          padding-top: 14px;
          padding-bottom: 12px;
          background: #fff1f7;
          color: #4a2635;
        }

        .creative-page__tab:hover {
          background: linear-gradient(180deg, #fff8fb 0%, #f7eaf0 100%);
          color: #a65f7d;
        }

        .creative-page__tab:focus-visible {
          outline: 2px solid #c88ba7;
          outline-offset: 2px;
        }

        .creative-page__tab-content {
          padding-top: 24px;
        }

        .creative-page__essay-list {
          border-top: 1px solid #e1d9d7;
        }
        .creative-page__essay {
          display: grid;
          grid-template-columns: 25px minmax(0, 1fr) 18px;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 11px 2px;
          border: 0;
          border-bottom: 1px solid #e1d9d7;
          background: transparent;
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: padding .18s ease, background .18s ease;
        }
        .creative-page__essay:hover {
          padding-left: 9px;
          padding-right: 9px;
          background: #f7eaf0;
        }
        .creative-page__essay-number {
          color: #a58c96;
          font: 10px/1 Arial, sans-serif;
        }
        .creative-page__essay-title {
          font: 700 14px/1.3 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.02em;
        }
        .creative-page__essay-arrow {
          justify-self: end;
          font-size: 17px;
        }

        .creative-page__alpine {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          margin-top: 30px;
          border: 1px solid #d8c1b9;
          background:
            radial-gradient(ellipse at 12% 0%, rgba(255,255,255,.95), transparent 45%),
            radial-gradient(ellipse at 92% 90%, rgba(177,126,119,.12), transparent 48%),
            linear-gradient(145deg, #fbf6ee 0%, #f3e9df 55%, #eee4e1 100%);
          color: #29201f;
          box-shadow: inset 0 1px 0 rgba(255,255,255,.9);
        }

        @keyframes alpine-blood-reveal {
          from { clip-path: inset(0 0 100% 0); }
          to { clip-path: inset(0 0 0 0); }
        }

        

        .creative-page__alpine-image-frame {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #e9ded6;
          border-bottom: 1px solid rgba(145,104,99,.32);
        }

        .creative-page__alpine-image {
          display: block;
          width: 100%;
          height: auto;
          max-height: none;
          object-fit: contain;
          object-position: center;
          filter: saturate(.88) contrast(1.035) sepia(.055);
        }

        .creative-page__alpine-crt {
          position: absolute;
          z-index: 2;
          inset: 0;
          pointer-events: none;
          opacity: .38;
          background:
            repeating-linear-gradient(
              to bottom,
              rgba(35,20,25,.13) 0px,
              rgba(35,20,25,.13) 1px,
              transparent 1px,
              transparent 3px
            ),
            linear-gradient(90deg,
              rgba(190,90,100,.055),
              transparent 24%,
              rgba(100,130,160,.045) 76%,
              rgba(190,90,100,.055)
            );
          mix-blend-mode: multiply;
        }

        .creative-page__alpine-content {
          position: relative;
          z-index: 1;
          padding: clamp(24px, 4vw, 42px) clamp(20px, 4.5vw, 48px) 34px;
          background:
            radial-gradient(ellipse at 85% 0%, rgba(255,255,255,.6), transparent 45%),
            linear-gradient(145deg, #fbf7f0, #f4eae4);
        }

        .creative-page__alpine-title {
          margin: 0 0 20px;
          font-family: "Aston Script", cursive;
          font-size: clamp(70px, 10vw, 112px);
          font-weight: normal;
          line-height: 1.18;
          letter-spacing: -.035em;
          background-image: linear-gradient(
            110deg,
            #b87582 0%,
            #d9a6ae 20%,
            #f2d9d7 32%,
            #c98b9b 44%,
            #f1d1d2 54%,
            #b87582 68%,
            #e3b4b8 82%,
            #b87582 100%
          );
          background-size: 240% 100%;
          background-position: 0% 50%;
          background-repeat: no-repeat;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter:
            drop-shadow(0 -1px 1px rgba(255,255,255,.7))
            drop-shadow(0 1px 0 rgba(130,75,80,.3))
            drop-shadow(0 3px 5px rgba(160,105,110,.18));
          animation: masthead-pearl-shimmer 8s ease-in-out infinite;
        }

        .creative-page__alpine-title span,
        .creative-page__alpine-title em {
          display: block;
          font-style: normal;
        }

        .creative-page__alpine-title em {
          margin-left: .42em;
        }

        .creative-page__alpine-copy {
          max-width: 760px;
          margin: 0;
          color: #403432;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: clamp(19px, 2.1vw, 23px);
          line-height: 1.55;
        }

        .creative-page__alpine-quote {
          max-width: 680px;
          margin: 20px 0 0;
          padding-left: 15px;
          border-left: 2px solid #bd8790;
          color: #865d62;
          font-family: "Portfolio Caslon", Georgia, serif;
          font-size: 19px;
          font-style: italic;
          line-height: 1.5;
        }

        .creative-page__alpine-link {
          display: inline-flex;
          gap: 12px;
          align-items: center;
          margin-top: 22px;
          padding: 11px 14px;
          border: 1px solid #493536;
          background: #493536;
          color: #fffaf5;
          font: 700 9px/1.3 Arial, sans-serif;
          letter-spacing: .12em;
          cursor: pointer;
          transition: background .18s ease, color .18s ease;
        }

        .creative-page__alpine-link:hover {
          background: #f1e2df;
          color: #493536;
        }

        @media (prefers-reduced-motion: reduce) {
          .creative-page__alpine-title {
            animation: none;
          }
        }

        @media (max-width: 560px) {
          .creative-page__alpine-content {
            padding: 23px 19px 25px;
          }
          .creative-page__alpine-title {
            font-size: clamp(66px, 16vw, 88px);
          }
        }

        /* Alpine is a full-bleed baby-pink page, not an inset card. */
        .creative-page:has(#creative-panel-alpine) {
          background: #fff1f7;
          color: #35262d;
        }

        .creative-page__alpine {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          margin: 0;
          padding: 0;
          border: 0;
          background: transparent;
          box-shadow: none;
          color: #35262d;
        }

        .creative-page__alpine-image-frame {
          position: relative;
          z-index: 1;
          width: 100%;
          overflow: hidden;
          background: transparent;
          border: 0;
        }

        .creative-page__alpine-content {
          position: relative;
          z-index: 1;
          padding: clamp(24px, 4vw, 42px) clamp(20px, 4.5vw, 48px) 34px;
          background: transparent;
        }

        .creative-page__alpine-copy {
          color: #40323a;
        }

        .creative-page__alpine-quote {
          border-left-color: #d69aad;
          color: #986b7d;
        }

        @media (prefers-reduced-motion: reduce) {
        }

        .creative-page__closing {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 18px;
          margin-top: 25px;
          padding-top: 17px;
          border-top: 1px solid #d8cdcf;
        }
        .creative-page__closing-copy {
          max-width: 420px;
          margin: 7px 0 0;
          color: #51474a;
          font: 14px/1.55 Georgia, "Times New Roman", serif;
        }
        .creative-page__contact {
          flex: 0 0 auto;
          padding: 10px 13px;
          border: 1px solid #191617;
          background: #191617;
          color: #fffaf8;
          font: 700 9px/1.3 Arial, sans-serif;
          letter-spacing: .12em;
          cursor: pointer;
        }
        .creative-page__contact:hover {
          background: #f1e4e8;
          color: #191617;
        }
        .creative-page__footer {
          margin: 20px 0 0;
          color: #98868d;
          font: 8px/1.5 Arial, sans-serif;
          letter-spacing: .12em;
        }

        @media (max-width: 560px) {
          .creative-page { padding: 21px 18px 27px; }
          .creative-page__navigation { gap: 15px; }
          .creative-page__hero { padding-top: 17px; }
          .creative-page__tabs { margin-top: 20px; }
          .creative-page__tab { padding-right: 12px; padding-left: 12px; }
          .creative-page__intro { font-size: 18px; }
          .creative-page__alpine-image { max-height: none; }
          .creative-page__alpine-content { padding: 19px 17px 16px; }
          .creative-page__closing {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}
      </style>

      <nav className="creative-page__tabs" role="tablist" aria-label="Creative work">
        <button
          type="button"
          role="tab"
          id="creative-tab-writing"
          aria-selected={activeTab === 'writing'}
          aria-controls="creative-panel-writing"
          className="creative-page__tab"
          onClick={() => setActiveTab('writing')}
        >
          PUBLISHED WRITING
        </button>
        <button
          type="button"
          role="tab"
          id="creative-tab-alpine"
          aria-selected={activeTab === 'alpine'}
          aria-controls="creative-panel-alpine"
          className="creative-page__tab"
          onClick={() => setActiveTab('alpine')}
        >
          ALPINE, TEXAS
        </button>
      </nav>

      {activeTab === 'writing' && (
        <header className="creative-page__hero">
          <h1 className="creative-page__headline">
            A BEAUTIFUL THING CAN HAVE <em>TEETH.</em>
          </h1>
          <p className="creative-page__intro">
            I write essays, cultural criticism, and fiction about the things that
            fascinate, unsettle, and refuse to stay neatly explained. I’m drawn
            to <span className="creative-page__highlight creative-page__highlight-pink">beauty with something darker underneath</span>:
            <span className="creative-page__highlight creative-page__highlight-lavender"> faith and grotesquerie</span>,
            <span className="creative-page__highlight creative-page__highlight-blue"> desire and decay</span>,
            the strange rituals of ordinary life. I believe
            <span className="creative-page__highlight creative-page__highlight-butter"> style and substance belong to one another</span> —
            and that good writing should leave a pulse behind.
          </p>
        </header>
      )}

      {activeTab === 'writing' && (
      <section
        className="creative-page__tab-content creative-page__work"
        id="creative-panel-writing"
        role="tabpanel"
        aria-labelledby="creative-tab-writing"
      >
        <div className="creative-page__section-head">
          <p className="creative-page__section-label">01 / PUBLISHED WRITING</p>
          <span className="creative-page__section-note">Essays · Culture · Film · Literature</span>
        </div>

        <div className="creative-page__essay-list">
          {essays.map((title, index) => (
            <button
              className="creative-page__essay"
              key={title}
              onClick={() => onOpen('editorial')}
            >
              <span className="creative-page__essay-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="creative-page__essay-title">{title}</span>
              <span className="creative-page__essay-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>
      )}

      {activeTab === 'alpine' && (
      <section
        className="creative-page__tab-content creative-page__alpine"
        id="creative-panel-alpine"
        role="tabpanel"
        aria-labelledby="creative-tab-alpine"
      >
        <div className="creative-page__alpine-image-frame">
          <img
            className="creative-page__alpine-image"
            src="/alpine%20texas%20pic.png"
            alt="Mood board for Alpine, Texas"
          />
          <span className="creative-page__alpine-crt" aria-hidden="true" />
        </div>

        <div className="creative-page__alpine-content">
          <h2 className="creative-page__alpine-title">
            <span>Alpine,</span>
            <em>Texas.</em>
          </h2>
          <p className="creative-page__alpine-copy">
            A Southern Gothic novel set in the feverish spectacle of a West
            Texas summer fair. Through Dasha’s eyes, a town of pageant queens,
            churchgoing respectability, and saccharine Americana begins to
            reveal its rot.
          </p>
          <p className="creative-page__alpine-quote">
            “Alpine is saccharine and rotten like a putrid, damselfly-ridden peach.”
          </p>
          <button
            className="creative-page__alpine-link"
            onClick={() => onOpen('manuscript')}
          >
            READ THE MANUSCRIPT EXCERPT <span aria-hidden="true">↗</span>
          </button>
        </div>
      </section>
      )}

      <footer className="creative-page__closing">
        <div>
          <p className="creative-page__section-label">A NOTE TO EDITORS &amp; COLLABORATORS</p>
          <p className="creative-page__closing-copy">
            For editorial commissions, cultural writing, literary projects,
            and collaborations with a point of view — I’d love to hear what
            you have in mind.
          </p>
        </div>
        <button className="creative-page__contact" onClick={() => onOpen('letter')}>
          GET IN TOUCH ↗
        </button>
      </footer>

      <p className="creative-page__footer">
        KAYA CARMEN — SELECTED WRITING &amp; WORK IN PROGRESS
      </p>
    </main>
  );
}
