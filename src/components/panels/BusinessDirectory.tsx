type Props = { onOpen: (id: string) => void; onBack?: () => void };

const services = [
  {
    number: '01',
    name: 'ATTENTION',
    heading: 'Give them something worth reading.',
    copy: 'Distinctive brand voice, engaging website copy, and editorial content that draws people in.',
  },
  {
    number: '02',
    name: 'TRUST',
    heading: 'Give them a reason to believe.',
    copy: 'Clear, considered messaging that makes your value understandable, credible, and memorable.',
  },
  {
    number: '03',
    name: 'ACTION',
    heading: 'Give them a reason to say yes.',
    copy: 'Strategic writing that turns interest into investment, and readers into customers.',
  },
];

export default function BusinessDirectory({ onOpen, onBack }: Props) {
  return (
    <main className="business-page">
      <style>{`
        @font-face {
          font-family: "Portfolio Arial Narrow";
          src: url("/fonts/Arial%20Narrow.ttf") format("truetype");
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        @font-face {
          font-family: "Portfolio Caslon";
          src: url("/fonts/Adobe%20Caslon%20Italic.otf") format("opentype");
          font-style: italic;
          font-weight: 400;
          font-display: swap;
        }

        .business-page {
          min-height: 100%;
          padding: 25px clamp(20px, 4vw, 42px) 32px;
          background: #fbfaf7;
          color: #191617;
          font-family: Arial, Helvetica, sans-serif;
        }

        .business-page * { box-sizing: border-box; }

        .business-page__topline {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid #d8cdcf;
          font: 700 9px/1.4 Arial, sans-serif;
          letter-spacing: .13em;
        }


        .business-page__back-row {
          padding: 10px 0 0;
        }

        .business-page__back-row button {
          padding: 5px 0;
          border: 0;
          background: transparent;
          color: #806b74;
          font: 700 9px/1.3 Arial, sans-serif;
          letter-spacing: .13em;
          cursor: pointer;
          transition: color .18s ease, transform .18s ease;
        }

        .business-page__back-row button:hover {
          color: #191617;
          transform: translateX(-3px);
        }

        .business-page__navigation {
          display: flex;
          gap: 27px;
          align-items: flex-start;
          padding: 19px 0 20px;
        }

        .business-page__folder {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          width: 112px;
          padding: 5px;
          border: 1px solid transparent;
          border-radius: 5px;
          background: transparent;
          color: #21191d;
          cursor: pointer;
          transition: background .18s ease, transform .18s ease;
        }

        .business-page__folder:hover {
          background: #f8e5ed;
          transform: translateY(-2px);
        }

        .business-page__folder img {
          width: 76px;
          height: 55px;
          object-fit: contain;
          filter: drop-shadow(0 3px 3px rgba(90, 44, 66, .13));
        }

        .business-page__folder span {
          font: 700 9px/1.35 Arial, sans-serif;
          letter-spacing: .055em;
          text-align: center;
        }

        .business-page__folder small {
          color: #89777e;
          font: 8px/1.3 Arial, sans-serif;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .business-page__hero {
          padding: 19px 0 24px;
          border-top: 1px solid #d8cdcf;
        }

        .business-page__eyebrow,
        .business-page__section-label {
          margin: 0;
          font: 700 9px/1.5 Arial, sans-serif;
          letter-spacing: .15em;
          text-transform: uppercase;
        }

        .business-page__headline {
          max-width: 660px;
          margin: 10px 0 13px;
          font: 800 clamp(39px, 6.2vw, 62px)/.94 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.075em;
          text-wrap: balance;
        }

        .business-page__headline span {
          color: #cf8eaa;
        }

        .business-page__subhead {
          margin: 0 0 13px;
          color: #76566a;
          font: italic 23px/1.2 "Portfolio Caslon", Georgia, serif;
        }

        .business-page__intro {
          max-width: 100%;
          margin: 0;
          color: #393336;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 20px;
          line-height: 1.55;
          letter-spacing: .005em;
        }

        .business-page__highlight {
          display: inline;
          padding: .025em .22em .075em;
          border-radius: .42em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        .business-page__highlight-pink { background: #f6dce9; }
        .business-page__highlight-lavender { background: #e9e3f5; }
        .business-page__highlight-butter { background: #f7edc9; }
        .business-page__highlight-blue { background: #dceaf3; }

        .business-page__services {
          padding-top: 18px;
          border-top: 1px solid #d8cdcf;
        }

        .business-page__services-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
          margin-bottom: 12px;
        }

        .business-page__services-note {
          color: #88787d;
          font: 8px/1.4 Arial, sans-serif;
          letter-spacing: .09em;
          text-align: right;
          text-transform: uppercase;
        }

        .business-page__service-list {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          border-top: 1px solid #e1d9d7;
        }

        .business-page__service {
          min-width: 0;
          padding: 13px 15px 8px 0;
        }

        .business-page__service + .business-page__service {
          padding-left: 15px;
          border-left: 1px solid #e1d9d7;
        }

        .business-page__service-number {
          display: block;
          margin-bottom: 12px;
          color: #b28a9b;
          font: 10px/1 Arial, sans-serif;
        }

        .business-page__service-name {
          display: block;
          margin-bottom: 8px;
          font: 700 9px/1.3 Arial, sans-serif;
          letter-spacing: .13em;
        }

        .business-page__service h2 {
          margin: 0 0 8px;
          font: 700 17px/1.08 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.045em;
        }

        .business-page__service p {
          margin: 0;
          color: #51474a;
          font: 15px/1.4 "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
        }

        .business-page__closing {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-top: 18px;
          padding-top: 14px;
          border-top: 1px solid #d8cdcf;
        }

        .business-page__closing p {
          max-width: 390px;
          margin: 0;
          color: #51474a;
          font: 15px/1.4 "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
        }

        .business-page__contact {
          flex: 0 0 auto;
          padding: 10px 13px;
          border: 1px solid #191617;
          background: #191617;
          color: #fffaf8;
          font: 700 9px/1.3 Arial, sans-serif;
          letter-spacing: .12em;
          cursor: pointer;
          transition: background .18s ease, color .18s ease;
        }

        .business-page__contact:hover {
          background: #f6dce9;
          color: #191617;
        }

        .business-page__footer {
          margin: 17px 0 0;
          color: #98868d;
          font: 8px/1.5 Arial, sans-serif;
          letter-spacing: .12em;
        }

        @media (max-width: 560px) {
          .business-page { padding: 21px 18px 27px; }
          .business-page__navigation { gap: 15px; }
          .business-page__headline { font-size: clamp(36px, 10vw, 52px); }
          .business-page__intro { font-size: 18px; }
          .business-page__service-list { grid-template-columns: 1fr; }
          .business-page__service,
          .business-page__service + .business-page__service {
            padding: 13px 0;
            border-left: 0;
            border-bottom: 1px solid #e1d9d7;
          }
          .business-page__service-number { margin-bottom: 8px; }
          .business-page__service h2 { max-width: 300px; }
          .business-page__closing {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <header className="business-page__hero">

        <h1 className="business-page__headline">
          WRITING THAT DRAWS THEM IN.
          <span> STRATEGY THAT WINS THEM OVER.</span>
        </h1>

        <p className="business-page__subhead">
          Stylistic writing meets strategic thinking.
        </p>

        <p className="business-page__intro">
          I help businesses develop a <span className="business-page__highlight business-page__highlight-pink">distinctive voice</span>,
          communicate what makes them worth choosing, and turn that value into
          writing people actually want to read. The result: <span className="business-page__highlight business-page__highlight-lavender">stronger connections</span>,
          <span className="business-page__highlight business-page__highlight-blue"> clearer messaging</span>, and
          <span className="business-page__highlight business-page__highlight-butter"> more compelling reasons to say yes</span>.
        </p>
      </header>

      <section className="business-page__services" aria-label="What the work does">
        <div className="business-page__services-head">
          <p className="business-page__section-label">WHAT GOOD WRITING CAN DO</p>
          <span className="business-page__services-note">THE WORK / THE RESULT</span>
        </div>

        <div className="business-page__service-list">
          {services.map((service) => (
            <article className="business-page__service" key={service.number}>
              <span className="business-page__service-number">{service.number}</span>
              <span className="business-page__service-name">{service.name}</span>
              <h2>{service.heading}</h2>
              <p>{service.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="business-page__closing">
        <p>Have a business with something worth saying? Let's make people want to listen.</p>
        <button
          className="business-page__contact"
          onClick={() => onOpen('letter')}
        >
          LET'S WORK TOGETHER ↗
        </button>
      </div>

      <p className="business-page__footer">
        CANDY APPLE — A CREATIVE WRITING &amp; BRAND STUDIO BY KAYA CARMEN
      </p>
    </main>
  );
}
