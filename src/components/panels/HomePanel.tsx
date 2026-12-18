import { useState } from 'react';

type Props = { onOpen: (id: string) => void };
type Section = 'about' | 'business' | 'creative' | 'contact';

const sections: { id: Section; number: string; label: string }[] = [
  { id: 'about', number: '01', label: 'ABOUT' },
  { id: 'business', number: '02', label: 'BUSINESS' },
  { id: 'creative', number: '03', label: 'CREATIVE' },
  { id: 'contact', number: '04', label: 'CONTACT' },
];

const essays = [
  'Faith Does Not Require Sanitization.',
  'The Piano Teacher’s Bataillean Cousin.',
  'The Rotten Sweetness of HBO’s “Sharp Objects”',
  'Eastern European Folklore, Death, and Perfume',
];

export default function HomePanel({ onOpen }: Props) {
  const [active, setActive] = useState<Section>('about');

  return (
    <main className="style-home">
      <style>{`
        @font-face {
          font-family: "Portfolio Caslon";
          src: url("/fonts/Adobe Caslon Regular.otf") format("opentype");
          font-display: swap;
        }
        @font-face {
          font-family: "Portfolio Caslon";
          src: url("/fonts/Adobe Caslon Italic.otf") format("opentype");
          font-style: italic;
          font-display: swap;
        }
        @font-face {
          font-family: "Portfolio Arial Narrow";
          src: url("/fonts/Arial%20Narrow.ttf") format("truetype");
          font-weight: 400;
          font-display: swap;
        }
        @font-face {
          font-family: "Portfolio Arial Narrow";
          src: url("/fonts/Arial%20Narrow%20Bold.ttf") format("truetype");
          font-weight: 700;
          font-display: swap;
        }

        .style-home {
          min-height: 100%;
          padding: 0 34px 25px;
          background: #fff;
          color: #191719;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
        }
        .style-home * { box-sizing: border-box; }

        .style-home__masthead {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 13px 0 11px;
          border-bottom: 1px solid rgb(0 0 0 / 17%);
          font-size: 10px;
          letter-spacing: .13em;
        }
        .style-home__masthead p { margin: 0; }

        .style-home__intro {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 116px;
          gap: 20px;
          align-items: center;
          padding: 25px 0 22px;
        }
        .style-home__intro-copy { min-width: 0; }
        .style-home__eyebrow {
          margin: 0 0 10px;
          color: #a4778b;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .16em;
        }
        .style-home__title {
          max-width: 510px;
          margin: 0;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(34px, 4.5vw, 51px);
          font-weight: 800;
          line-height: .94;
          letter-spacing: -.075em;
        }
        .style-home__title em {
          color: #bd82a0;
          font-family: "Portfolio Caslon", Georgia, serif;
          font-weight: 400;
          letter-spacing: -.045em;
        }
        .style-home__intro-text {
          max-width: 440px;
          margin: 12px 0 0;
          color: #494147;
          font-size: 16px;
          line-height: 1.42;
        }
        .style-home__portrait {
          position: relative;
          width: 116px;
          height: 145px;
          margin: 0;
          overflow: hidden;
          background: #f2e8ed;
          transform: rotate(2deg);
          box-shadow: 4px 5px 0 #f3e6ed;
        }
        .style-home__portrait img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 35%;
          filter: saturate(.82) contrast(1.04);
        }
        .style-home__portrait::after {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            repeating-linear-gradient(
              to bottom,
              rgba(49, 49, 93, .07) 0px,
              rgba(49, 49, 93, .07) 1px,
              transparent 1px,
              transparent 4px
            ),
            linear-gradient(135deg, rgba(235, 166, 202, .16), rgba(119, 161, 207, .18));
          content: "";
        }
        .style-home__portrait-caption {
          margin: 9px 0 0;
          color: #8c7882;
          font-size: 8px;
          letter-spacing: .1em;
          text-align: right;
        }

        .style-home__tagline {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 11px 0;
          border-top: 1px solid rgb(0 0 0 / 17%);
          border-bottom: 1px solid rgb(0 0 0 / 17%);
        }
        .style-home__tagline p {
          margin: 0;
          font-family: "Portfolio Caslon", Georgia, serif;
          font-size: 16px;
          font-style: italic;
        }
        .style-home__tagline span {
          color: #9a8290;
          font-size: 9px;
          letter-spacing: .1em;
          white-space: nowrap;
        }

        .style-home__nav {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 0;
          padding: 17px 0 15px;
          border-bottom: 1px solid rgb(0 0 0 / 17%);
        }
        .style-home__nav-button {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 5px;
          min-width: 0;
          padding: 5px 9px 8px 0;
          border: 0;
          background: transparent;
          color: #292329;
          text-align: left;
          cursor: pointer;
        }
        .style-home__nav-button + .style-home__nav-button {
          padding-left: 13px;
          border-left: 1px solid #eee7ea;
        }
        .style-home__nav-number {
          color: #a78b99;
          font-size: 9px;
          letter-spacing: .1em;
          transition: transform .2s ease, color .2s ease;
        }
        .style-home__nav-label {
          position: relative;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(13px, 1.7vw, 17px);
          font-weight: 800;
          letter-spacing: -.035em;
        }
        .style-home__nav-label::after {
          position: absolute;
          right: 0;
          bottom: -3px;
          left: 0;
          height: 5px;
          z-index: -1;
          background: transparent;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform .22s ease, background .22s ease;
          content: "";
        }
        .style-home__nav-button:hover .style-home__nav-number {
          color: #bd789c;
          transform: translateX(3px);
        }
        .style-home__nav-button:hover .style-home__nav-label::after,
        .style-home__nav-button[aria-pressed="true"] .style-home__nav-label::after {
          background: #f3dce8;
          transform: scaleX(1);
        }
        .style-home__nav-button[aria-pressed="true"] .style-home__nav-number {
          color: #bd789c;
        }
        .style-home__nav-button:focus-visible,
        .style-home button:focus-visible {
          outline: 2px solid #c58ba6;
          outline-offset: 4px;
        }

        .style-home__content {
          min-height: 345px;
          padding: 24px 0 20px;
          animation: home-appear .28s ease both;
        }
        @keyframes home-appear {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .style-home__section-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 17px;
        }
        .style-home__section-label {
          margin: 0;
          color: #a4778b;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: .15em;
        }
        .style-home__section-note {
          color: #9a8d93;
          font-size: 9px;
          letter-spacing: .08em;
          text-align: right;
        }
        .style-home__section-heading {
          max-width: 590px;
          margin: 0 0 13px;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(29px, 4.2vw, 43px);
          font-weight: 800;
          line-height: .98;
          letter-spacing: -.065em;
        }
        .style-home__body-copy {
          max-width: 610px;
          margin: 0;
          color: #403a3e;
          font-size: 17px;
          line-height: 1.52;
        }
        .style-home__highlight {
          display: inline;
          padding: .025em .18em .075em;
          border-radius: .25em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }
        .style-home__pink { background: #f6dce9; }
        .style-home__lavender { background: #e9e3f5; }
        .style-home__butter { background: #f7edc9; }
        .style-home__blue { background: #dceaf3; }

        .style-home__detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-top: 23px;
        }
        .style-home__detail {
          padding-top: 11px;
          border-top: 1px solid #e8dfe3;
        }
        .style-home__detail h3 {
          margin: 0 0 6px;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: -.025em;
        }
        .style-home__detail p {
          margin: 0;
          color: #655b61;
          font-size: 14px;
          line-height: 1.4;
        }

        .style-home__project-list {
          margin-top: 20px;
          border-top: 1px solid #e8dfe3;
        }
        .style-home__project {
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr) 20px;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 13px 2px;
          border: 0;
          border-bottom: 1px solid #eee8eb;
          background: transparent;
          color: #211c20;
          text-align: left;
          cursor: pointer;
          transition: padding .18s ease, background .18s ease;
        }
        .style-home__project:hover {
          padding-right: 8px;
          padding-left: 8px;
          background: #fcf5f8;
        }
        .style-home__project-number {
          color: #b28da0;
          font-size: 10px;
          letter-spacing: .08em;
        }
        .style-home__project-title {
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: 15px;
          font-weight: 700;
          line-height: 1.25;
        }
        .style-home__project-arrow {
          color: #bd82a0;
          font-size: 17px;
          text-align: right;
          transition: transform .18s ease;
        }
        .style-home__project:hover .style-home__project-arrow {
          transform: translate(2px, -2px);
        }

        .style-home__folder-links {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 21px;
        }
        .style-home__folder-link {
          display: flex;
          align-items: center;
          gap: 11px;
          min-width: 0;
          padding: 12px;
          border: 1px solid #ead5df;
          background: #fcf3f7;
          color: #32232b;
          text-align: left;
          cursor: pointer;
          transition: transform .2s ease, background .2s ease;
        }
        .style-home__folder-link:nth-child(2) {
          border-color: #ddd4eb;
          background: #f5f1fa;
        }
        .style-home__folder-link:hover {
          transform: translateY(-3px);
          background: #f8e6ef;
        }
        .style-home__folder-link:nth-child(2):hover {
          background: #ece5f6;
        }
        .style-home__folder-link img {
          width: 38px;
          height: 29px;
          object-fit: contain;
        }
        .style-home__folder-copy {
          display: flex;
          flex-direction: column;
          gap: 3px;
          min-width: 0;
        }
        .style-home__folder-copy strong {
          font-size: 11px;
          letter-spacing: .07em;
        }
        .style-home__folder-copy small {
          color: #82717a;
          font-size: 10px;
        }

        .style-home__contact-line {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 20px;
          margin-top: 23px;
        }
        .style-home__text-link {
          padding: 4px 0;
          border: 0;
          border-bottom: 1px solid #dfbdcd;
          background: transparent;
          color: #71475b;
          font-family: inherit;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .08em;
          text-decoration: none;
          cursor: pointer;
        }
        .style-home__text-link:hover { color: #c17f9e; }

        .style-home__footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding-top: 13px;
          border-top: 1px solid rgb(0 0 0 / 17%);
        }
        .style-home__footer p {
          margin: 0;
          color: #806a76;
          font-family: "Portfolio Caslon", Georgia, serif;
          font-size: 14px;
          font-style: italic;
        }
        .style-home__footer span {
          color: #9b8d94;
          font-size: 8px;
          letter-spacing: .1em;
          white-space: nowrap;
        }

        @media (max-width: 640px) {
          .style-home { padding: 0 18px 18px; }
          .style-home__masthead { font-size: 8px; }
          .style-home__intro { grid-template-columns: minmax(0, 1fr) 88px; gap: 13px; }
          .style-home__portrait { width: 88px; height: 116px; }
          .style-home__title { font-size: clamp(30px, 8vw, 43px); }
          .style-home__intro-text { font-size: 14px; }
          .style-home__tagline p { font-size: 14px; }
          .style-home__tagline span { font-size: 7px; }
          .style-home__nav-button + .style-home__nav-button { padding-left: 8px; }
          .style-home__nav-label { font-size: 12px; }
          .style-home__detail-grid { grid-template-columns: 1fr; gap: 13px; }
          .style-home__folder-links { grid-template-columns: 1fr; }
          .style-home__footer { align-items: flex-start; flex-direction: column; }
        }

        @media (prefers-reduced-motion: reduce) {
          .style-home__content { animation: none; }
          .style-home * { transition-duration: .01ms !important; }
        }
      `}</style>

      <header className="style-home__masthead">
        <p><strong>KAYA CARMEN</strong></p>
        <p>MONTRÉAL · WRITER &amp; EDITOR</p>
      </header>

      <section className="style-home__intro">
        <div className="style-home__intro-copy">
          <p className="style-home__eyebrow">WRITING / EDITORIAL / CREATIVE PRACTICE</p>
          <h1 className="style-home__title">
            A WRITER DRAWN TO THE <em>beautiful</em> AND THE GROTESQUE.
          </h1>
          <p className="style-home__intro-text">
            Style and substance. Tenderness and machinery. A little sweetness,
            a little rot.
          </p>
        </div>
        <figure className="style-home__portrait">
          <img src="/about/portraiteditorial.webp" alt="Editorial portrait of Kaya Carmen" />
        </figure>
      </section>
      <p className="style-home__portrait-caption">KAYACARMEN.PNG · MONTRÉAL</p>

      <div className="style-home__tagline">
        <p>A good piece of writing should have a pulse.</p>
        <span>EST. MMXXVI</span>
      </div>

      <nav className="style-home__nav" aria-label="Main navigation">
        {sections.map((section) => (
          <button
            key={section.id}
            className="style-home__nav-button"
            onClick={() => setActive(section.id)}
            aria-pressed={active === section.id}
          >
            <span className="style-home__nav-number">{section.number} /</span>
            <span className="style-home__nav-label">{section.label}</span>
          </button>
        ))}
      </nav>

      <section className="style-home__content" key={active}>
        {active === 'about' && (
          <>
            <div className="style-home__section-top">
              <p className="style-home__section-label">01 / PERSONAL FILE</p>
              <span className="style-home__section-note">THE PERSON BEHIND THE WORK</span>
            </div>
            <h2 className="style-home__section-heading">
              Nothing meaningful is without beauty.
            </h2>
            <p className="style-home__body-copy">
              I'm a Montréal-based writer who studied Creative Writing at
              Concordia University. I'm currently working on my debut novel,
              <span className="style-home__highlight style-home__pink"> Alpine, Texas</span>,
              a Southern Gothic literary thriller exploring the uneasy
              consequences of our desire to aestheticize experience. My work
              is interested in contradiction, identity, and existential
              philosophy.
            </p>
            <div className="style-home__detail-grid">
              <div className="style-home__detail">
                <h3>INFLUENCES</h3>
                <p>
                  <span className="style-home__highlight style-home__lavender">Nabokov, Dostoevsky, David Lynch, Georges Bataille</span>,
                  Gillian Flynn, and the strange theatre of ordinary life.
                </p>
              </div>
              <div className="style-home__detail">
                <h3>BEYOND THE KEYBOARD</h3>
                <p>
                  Russian literature, experimental cinema, Twin Peaks,
                  travelling, Prague, and working on my novel.
                </p>
              </div>
            </div>
            <p className="style-home__body-copy" style={{ marginTop: 20 }}>
              Tenderness meets machinery. Divinity turns digital.
              <span className="style-home__highlight style-home__butter"> Candy's sweet and rots your teeth.</span>
            </p>
          </>
        )}

        {active === 'business' && (
          <>
            <div className="style-home__section-top">
              <p className="style-home__section-label">02 / COMMERCIAL WRITING</p>
              <span className="style-home__section-note">STRATEGY WITH A CREATIVE INSTINCT</span>
            </div>
            <h2 className="style-home__section-heading">
              Words with a point of view.
            </h2>
            <p className="style-home__body-copy">
              I help businesses develop a
              <span className="style-home__highlight style-home__pink"> distinctive voice</span>,
              communicate what makes them worth choosing, and turn that value
              into writing people actually want to read. Brand voice, web copy,
              editorial content, and thoughtful marketing communications.
            </p>
            <div className="style-home__detail-grid">
              <div className="style-home__detail">
                <h3>ATTENTION</h3>
                <p>Distinctive brand voice, engaging website copy, and editorial content that draws people in.</p>
              </div>
              <div className="style-home__detail">
                <h3>TRUST</h3>
                <p>Clear, considered messaging that makes your value understandable, credible, and memorable.</p>
              </div>
              <div className="style-home__detail">
                <h3>ACTION</h3>
                <p>Strategic writing that turns interest into investment, and readers into customers.</p>
              </div>
              <div className="style-home__detail">
                <h3>THE APPROACH</h3>
                <p>Research, concepting, SEO and AEO, brand storytelling, and a strong editorial instinct.</p>
              </div>
            </div>
            <div className="style-home__folder-links">
              <button className="style-home__folder-link" onClick={() => onOpen('copydesk')}>
                <img src="/folder.webp" alt="" />
                <span className="style-home__folder-copy">
                  <strong>BRAND &amp; WEB COPY ↗</strong>
                  <small>Selected copywriting projects</small>
                </span>
              </button>
              <button className="style-home__folder-link" onClick={() => onOpen('marketing')}>
                <img src="/folder.webp" alt="" />
                <span className="style-home__folder-copy">
                  <strong>MARKETING &amp; B2B ↗</strong>
                  <small>Campaigns and content</small>
                </span>
              </button>
            </div>
          </>
        )}

        {active === 'creative' && (
          <>
            <div className="style-home__section-top">
              <p className="style-home__section-label">03 / INDEPENDENT WRITING</p>
              <span className="style-home__section-note">FICTION · ESSAYS · CRITICISM</span>
            </div>
            <h2 className="style-home__section-heading">
              A beautiful thing can have <em style={{ color: '#bd82a0', fontFamily: '"Portfolio Caslon", Georgia, serif', fontWeight: 400 }}>teeth.</em>
            </h2>
            <p className="style-home__body-copy">
              I write essays, cultural criticism, and fiction about the things
              that fascinate, unsettle, and refuse to stay neatly explained.
              I'm drawn to
              <span className="style-home__highlight style-home__lavender"> beauty with something darker underneath</span>:
              faith and grotesquerie, desire and decay, the strange rituals
              of ordinary life.
            </p>
            <div className="style-home__project-list">
              <div className="style-home__section-top" style={{ margin: '13px 0 0' }}>
                <p className="style-home__section-label">SELECTED ESSAYS &amp; CRITICISM</p>
                <span className="style-home__section-note">01 — 04</span>
              </div>
              {essays.map((essay, index) => (
                <button
                  className="style-home__project"
                  key={essay}
                  onClick={() => onOpen('editorial')}
                >
                  <span className="style-home__project-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="style-home__project-title">{essay}</span>
                  <span className="style-home__project-arrow">↗</span>
                </button>
              ))}
            </div>
            <div className="style-home__folder-links">
              <button className="style-home__folder-link" onClick={() => onOpen('editorial')}>
                <img src="/folder.webp" alt="" />
                <span className="style-home__folder-copy">
                  <strong>PUBLISHED WRITING ↗</strong>
                  <small>Essays, film, literature, culture</small>
                </span>
              </button>
              <button className="style-home__folder-link" onClick={() => onOpen('manuscript')}>
                <img src="/folder.webp" alt="" />
                <span className="style-home__folder-copy">
                  <strong>ALPINE, TEXAS ↗</strong>
                  <small>Southern Gothic novel</small>
                </span>
              </button>
            </div>
          </>
        )}

        {active === 'contact' && (
          <>
            <div className="style-home__section-top">
              <p className="style-home__section-label">04 / CORRESPONDENCE</p>
              <span className="style-home__section-note">OPEN FOR THE RIGHT PROJECTS</span>
            </div>
            <h2 className="style-home__section-heading">
              Have a project with a pulse?
            </h2>
            <p className="style-home__body-copy">
              For writing commissions, editorial projects, collaborations,
              and interesting things that don't fit neatly into a category.
              I'd love to hear what you have in mind.
            </p>
            <div className="style-home__contact-line">
              <a className="style-home__text-link" href="mailto:kayacarmencopy@gmail.com">
                EMAIL KAYA ↗
              </a>
              <a
                className="style-home__text-link"
                href="https://www.linkedin.com/in/kaya-carmen-7105943a6/"
                target="_blank"
                rel="noreferrer"
              >
                LINKEDIN ↗
              </a>
              <button className="style-home__text-link" onClick={() => onOpen('letter')}>
                CONTACT PAGE ↗
              </button>
            </div>
            <div className="style-home__detail-grid">
              <div className="style-home__detail">
                <h3>BASED IN</h3>
                <p>Montréal, Québec · Available for remote work.</p>
              </div>
              <div className="style-home__detail">
                <h3>INTERESTED IN</h3>
                <p>Editorial writing, brand storytelling, publishing, culture, and creative collaborations.</p>
              </div>
            </div>
          </>
        )}
      </section>

      <footer className="style-home__footer">
        <p>Kaya Carmen. Montréal.</p>
        <span>END OF INDEX · KC © 2026</span>
      </footer>
    </main>
  );
}
