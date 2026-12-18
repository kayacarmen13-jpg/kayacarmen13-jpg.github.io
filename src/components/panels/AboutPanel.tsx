import { site } from '../../content';

type Props = { onOpen: (id: string) => void };

export default function AboutPanel({ onOpen }: Props) {
  return (
    <main className="about-panel">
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

        .about-panel {
          min-height: 100%;
          background: #fff;
          color: #171717;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
        }

        .about-panel * {
          box-sizing: border-box;
        }

        .about-panel .about-inline-link {
          display: inline;
          padding: 0;
          border: 0;
          border-bottom: 1px solid currentColor;
          background: transparent;
          color: inherit;
          font: inherit;
          font-weight: 700;
          line-height: inherit;
          cursor: pointer;
          transition: color .18s ease, border-color .18s ease;
        }

        .about-panel .about-inline-link:hover {
          color: #a65f7d;
          border-color: #a65f7d;
        }

        .about-panel .about-inline-link:focus-visible {
          outline: 2px solid #c88ba7;
          outline-offset: 3px;
        }

        .about-panel .about-masthead {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 16px 36px;
          border-bottom: 1px solid rgb(0 0 0 / 20%);
          font-size: 10px;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .about-panel .about-hero {
          padding: 34px 36px 24px;
        }

        .about-panel .about-philosophy {
          max-width: 1000px;
          margin: 0;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(24px, 3vw, 38px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -.075em;
          text-wrap: balance;
        }

        .about-panel .about-headline-italic {
          font-family: "Portfolio Caslon", Georgia, serif;
          font-style: italic;
          font-weight: 400;
          letter-spacing: -.045em;
        }

        .about-panel .about-author {
          padding: 24px 36px 34px;
        }

        .about-panel .about-author-inner {
          max-width: 1000px;
        }

        .about-panel .about-author-bio {
          max-width: 940px;
          margin: 0;
          font-size: clamp(19px, 2.1vw, 23px);
          line-height: 1.55;
        }

        .about-panel .about-author-bio em {
          font-family: "Portfolio Caslon", Georgia, serif;
          font-style: italic;
        }

        .about-panel .about-highlight {
          display: inline;
          padding: .025em .22em .075em;
          border-radius: .42em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        .about-panel .about-highlight-pink {
          background: #f6dce9;
        }

        .about-panel .about-highlight-lavender {
          background: #e9e3f5;
        }

        .about-panel .about-highlight-butter {
          background: #f7edc9;
        }

        .about-panel .about-highlight-blue {
          background: #dceaf3;
        }

        .about-panel .about-collage {
          padding: 0 36px 42px;
        }

        .about-panel .about-collage-grid {
          display: grid;
          grid-template-columns: 1.15fr .85fr .85fr;
          grid-template-rows: 220px 220px;
          gap: 12px;
        }

        .about-panel .about-collage-item {
          min-width: 0;
          min-height: 0;
          margin: 0;
          overflow: hidden;
        }

        .about-panel .about-collage-item img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .about-panel .about-collage-portrait {
          grid-row: 1 / 3;
        }

        .about-panel .about-collage-cosmos {
          grid-column: 2 / 4;
        }

        .about-panel .about-collage-cosmos img {
          object-fit: contain;
          object-position: center;
          background: #f7f3f5;
        }

        .about-panel .about-collage-screenshot {
          grid-column: 2 / 4;
        }

        .about-panel .about-collage-cute {
          grid-column: 2 / 4;
          display: none;
        }

        .about-panel .about-beyond {
          padding: 34px 36px 42px;
          border-top: 1px solid rgb(0 0 0 / 20%);
        }

        .about-panel .about-section-heading {
          margin: 0 0 24px;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(34px, 5vw, 58px);
          font-weight: 800;
          line-height: .95;
          letter-spacing: -.075em;
        }

        .about-panel .about-bio {
          max-width: 940px;
          margin: 0 0 34px;
          font-size: clamp(19px, 2.1vw, 23px);
          line-height: 1.55;
        }

        .about-panel .about-bio-emphasis {
          font-family: "Portfolio Caslon", Georgia, serif;
          font-style: italic;
        }

        .about-panel .about-highlight {
          display: inline;
          padding: .025em .22em .075em;
          border-radius: .42em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        .about-panel .about-highlight-pink {
          background: #f6dce9;
        }

        .about-panel .about-highlight-lavender {
          background: #e9e3f5;
        }

        .about-panel .about-highlight-butter {
          background: #f7edc9;
        }

        .about-panel .about-highlight-blue {
          background: #dceaf3;
        }

        .about-panel .about-photo-grid {
          display: grid;
          grid-template-columns: 1.35fr .85fr;
          gap: 14px;
          align-items: stretch;
        }

        .about-panel .about-photo-main {
          min-width: 0;
        }

        .about-panel .about-photo-main img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 390px;
          max-height: 570px;
          object-fit: cover;
          object-position: center;
        }

        .about-panel .about-photo-side {
          display: grid;
          grid-template-rows: 1fr 1fr;
          gap: 14px;
          min-width: 0;
        }

        .about-panel .about-photo-side img {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 185px;
          max-height: 278px;
          object-fit: cover;
          object-position: center;
        }

        .about-panel .about-photo-caption {
          margin-top: 7px;
          font-size: 10px;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: rgb(0 0 0 / 55%);
        }

        .about-panel .about-signoff {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 10px 24px;
          margin-top: 36px;
          padding-top: 17px;
          border-top: 1px solid rgb(0 0 0 / 70%);
          font-size: 12px;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .about-panel .about-signoff-name {
          font-weight: 700;
        }

        .about-panel .about-signoff a {
          color: inherit;
          text-decoration: none;
        }

        .about-panel .about-signoff a:hover {
          opacity: .55;
        }

        .about-panel .about-footer {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 17px 36px;
          border-top: 1px solid rgb(0 0 0 / 20%);
          color: rgb(0 0 0 / 50%);
          font-size: 10px;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        @media (max-width: 640px) {
          .about-panel .about-masthead {
            padding: 14px 20px;
          }

          .about-panel .about-hero {
            padding: 25px 20px 22px;
          }

          .about-panel .about-philosophy {
            font-size: clamp(35px, 9vw, 48px);
          }

          .about-panel .about-author {
            padding: 18px 20px 27px;
          }

          .about-panel .about-author-bio {
            font-size: 19px;
          }

          .about-panel .about-collage {
            padding: 0 20px 30px;
          }

          .about-panel .about-collage-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 260px 170px;
            gap: 9px;
          }

          .about-panel .about-collage-portrait {
            grid-column: 1 / 3;
            grid-row: auto;
          }

          .about-panel .about-collage-screenshot {
            grid-column: auto;
          }

          .about-panel .about-beyond {
            padding: 27px 20px 32px;
          }

          .about-panel .about-bio {
            font-size: 19px;
          }

          .about-panel .about-photo-grid {
            grid-template-columns: 1fr;
          }

          .about-panel .about-photo-main img {
            min-height: 0;
            aspect-ratio: 4 / 3;
          }

          .about-panel .about-photo-side {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: 1fr;
          }

          .about-panel .about-photo-side img {
            min-height: 130px;
            aspect-ratio: 1 / 1;
          }

          .about-panel .about-signoff {
            margin-top: 27px;
          }

          .about-panel .about-footer {
            padding: 15px 20px;
          }
        }
      `}</style>

      <section className="about-hero">
        <h1 className="about-philosophy">
          I don't believe in separating style from substance. Nothing
          meaningful is without <span className="about-headline-italic">beauty.</span>
        </h1>
      </section>

      <section className="about-author">
        <div className="about-author-inner">
          <p className="about-author-bio">
            Kaya Carmen is a Montréal-based writer who studied <span className="about-highlight about-highlight-lavender"><button type="button" className="about-inline-link" onClick={() => onOpen('editorial')}>Creative Writing</button> at Concordia University</span>. She is currently working on her debut novel, <em className="about-highlight about-highlight-pink"><button type="button" className="about-inline-link" onClick={() => onOpen('manuscript')}>Alpine, Texas</button></em>, a <span className="about-highlight about-highlight-butter">Southern Gothic literary thriller</span> exploring the uneasy consequences of our desire to aestheticize experience. Inspired by writers and filmmakers including <span className="about-highlight about-highlight-blue">Vladimir Nabokov, Fyodor Dostoevsky, David Lynch, Georges Bataille, and Gillian Flynn</span>, her work is interested in contradiction, identity, and existential philosophy.
            <br /><br />
            She writes <em className="about-highlight about-highlight-lavender"><a className="about-inline-link" href="https://cherrycokegirl33.substack.com/" target="_blank" rel="noreferrer">Rotten Angel</a></em>, a Substack publishing essays on film, literature, beauty, and the grotesque. Alongside her independent writing, she works as a <span className="about-highlight about-highlight-pink">writer and editor at a <button type="button" className="about-inline-link" onClick={() => onOpen('marketing')}>B2B marketing</button> agency</span>, bringing together editorial instinct, research, and strategic communication.
          </p>
        </div>
      </section>

      <section className="about-collage" aria-label="Photographic collage">
        <div className="about-collage-grid">
          <figure className="about-collage-item about-collage-portrait">
            <img
              src="/about/portraiteditorial.png"
              alt="Editorial portrait of Kaya Carmen"
            />
          </figure>

          <figure className="about-collage-item about-collage-cosmos">
            <img
              src="/about/portrait%20cute.jpg"
              alt="A photograph from Kaya's personal archive"
              loading="lazy"
            />
          </figure>

          <figure className="about-collage-item about-collage-screenshot">
            <img
              src="/about/Screenshot%202026-12-06%20at%204.50.58%E2%80%AFPM.jpeg"
              alt="A personal photograph from December 2026"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      <section className="about-beyond">
        <h2 className="about-section-heading">BEYOND THE KEYBOARD</h2>

        <p className="about-bio">
          Beyond the keyboard, I love reading <span className="about-highlight about-highlight-lavender">Russian literature</span>,
          travelling (<span className="about-highlight about-highlight-pink">Prague</span> is my current favourite place),
          watching <span className="about-highlight about-highlight-blue">experimental cinema</span> or re-watching <span className="about-highlight about-highlight-butter about-bio-emphasis">Twin Peaks</span>,
          working on my novel, and spending time with loved ones and our adorable kitty, <span className="about-highlight about-highlight-pink">Pepper!</span>
        </p>

        <div className="about-photo-grid">
          <figure className="about-photo-main m-0">
            <img
              src="/about/prague.jpeg"
              alt="Photograph from Kaya's travels in Prague"
              loading="lazy"
            />
            <figcaption className="about-photo-caption">PRAGUE</figcaption>
          </figure>

          <div className="about-photo-side">
            <figure className="m-0">
              <img
                src="/IMG_3321.jpeg"
                alt="Kaya holding a buffalo"
                loading="lazy"
              />
            </figure>

            <figure className="m-0">
              <img
                src="/about/praguechurch.jpeg"
                alt="Church architecture in Prague"
                loading="lazy"
              />
              <figcaption className="about-photo-caption">PRAGUE</figcaption>
            </figure>
          </div>
        </div>

        <div className="about-signoff">
          <span className="about-signoff-name">Kaya Carmen. Montréal.</span>
          <span>Open for commissions, collaborations, and projects.</span>
          <a href="mailto:kayacarmencopy@gmail.com">
            Contact kayacarmencopy@gmail.com
          </a>
        </div>
      </section>

      <footer className="about-footer">
        <span>END OF PERSONAL FILE</span>
        <span>{site.name} © 2026</span>
      </footer>
    </main>
  );
}
