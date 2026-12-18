type Props = {
  onContact: () => void;
};

const offerings = [
  {
    number: '01',
    category: 'ONE-OFF EDITORIAL',
    name: 'The Individual Blog',
    price: 'FROM $350',
    unit: '/ ARTICLE',
    description:
      'A well-researched, thoughtfully written article that gives your audience something worth reading — and gives your brand something worth being found for.',
    includes: [
      'Topic research and editorial direction',
      'Long-form article writing',
      'SEO and AEO-informed optimization',
      'Headline and meta description',
      'One round of revisions',
    ],
    note: 'Final pricing varies depending on article scope, research requirements, and word count.',
    featured: true,
  },
  {
    number: '02',
    category: 'ONGOING EDITORIAL',
    name: 'The Blog Retainer',
    price: 'FROM $1,300',
    unit: '/ MONTH',
    description:
      'A consistent publishing rhythm for brands that want to build authority, strengthen search visibility, and keep giving their audience a reason to come back.',
    includes: [
      'Four blog articles per month',
      'Topic and keyword research',
      'SEO and AEO-informed writing',
      'Editorial planning and consistency',
      'One round of revisions per article',
    ],
    note: 'Monthly scope and pricing can be tailored to your publishing needs and preferred article length.',
  },
  {
    number: '03',
    category: 'WEBSITE & CONVERSION',
    name: 'Website Audit & Rewrite',
    price: 'FROM $950',
    unit: '/ PROJECT',
    description:
      'A strategic review and rewrite that makes your website clearer, more compelling, and better equipped to turn visitors into customers.',
    includes: [
      'Review of existing website copy',
      'Rewritten and refined page content',
      'Search-informed copy optimization',
      'Clearer calls to action and conversion goals',
      'Consistent brand voice and messaging',
    ],
    note: 'Final pricing depends on the number of pages, existing content, and the scope of the rewrite.',
  },
  {
    number: '04',
    category: 'COMPLETE EDITORIAL PARTNERSHIP',
    name: 'The Full Editorial Retainer',
    price: 'FROM $2,500',
    unit: '/ MONTH',
    description:
      'Your outsourced editorial and content partner. A considered, cohesive approach to everything your brand puts into words — from the first search result to the final call to action.',
    includes: [
      'Ongoing blog and long-form content',
      'LinkedIn and thought leadership writing',
      'Content strategy and editorial planning',
      'Website and landing-page copy support',
      'SEO and AEO-informed optimization',
      'Brand voice and messaging consistency',
    ],
    note: 'A comprehensive monthly partnership. Deliverables and scope are tailored to your brand and goals.',
    flagship: true,
  },
];

export default function Offering({ onContact }: Props) {
  return (
    <main className="offering-page">
      <style>{`
        .offering-page {
          min-height: 100%;
          padding: 25px clamp(20px, 4vw, 42px) 38px;
          background: #fbfaf7;
          color: #191617;
          font-family: Arial, Helvetica, sans-serif;
        }
        .offering-page * { box-sizing: border-box; }
        .offering-page__topline {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding-bottom: 10px;
          border-bottom: 1px solid #d8cdcf;
          font: 700 9px/1.4 Arial, sans-serif;
          letter-spacing: .13em;
        }
        .offering-page__hero {
          padding: 27px 0 25px;
          border-bottom: 1px solid #d8cdcf;
        }
        .offering-page__eyebrow {
          margin: 0;
          font: 700 9px/1.5 Arial, sans-serif;
          letter-spacing: .16em;
        }
        .offering-page__headline {
          margin: 12px 0 14px;
          font: 800 clamp(43px, 7vw, 76px)/.91 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.075em;
        }
        .offering-page__headline span { color: #cf8eaa; }
        .offering-page__intro {
          max-width: 680px;
          margin: 0;
          color: #393336;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 20px;
          line-height: 1.55;
        }
        .offering-page__intro em {
          color: #76566a;
          font-family: "Portfolio Caslon", Georgia, serif;
        }
        .offering-page__section-head {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 12px;
          padding: 17px 0 12px;
        }
        .offering-page__section-head p {
          margin: 0;
          font: 700 9px/1.4 Arial, sans-serif;
          letter-spacing: .14em;
        }
        .offering-page__section-head span {
          color: #88787d;
          font: 8px/1.4 Arial, sans-serif;
          letter-spacing: .09em;
          text-transform: uppercase;
          text-align: right;
        }
        .offering-page__grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          border-top: 1px solid #d8cdcf;
          border-left: 1px solid #d8cdcf;
        }
        .offering-page__item {
          min-width: 0;
          padding: 21px clamp(15px, 2.4vw, 27px) 22px;
          border-right: 1px solid #d8cdcf;
          border-bottom: 1px solid #d8cdcf;
        }
        .offering-page__item--featured {
          background: linear-gradient(145deg, #fff8fb 0%, #f8eaf0 100%);
        }
        .offering-page__item--flagship {
          background: #f2eaf0;
        }
        .offering-page__meta {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          color: #806b74;
          font: 700 8px/1.4 Arial, sans-serif;
          letter-spacing: .12em;
        }
        .offering-page__name {
          margin: 18px 0 9px;
          font: 800 clamp(23px, 3vw, 34px)/.98 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.055em;
        }
        .offering-page__price {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 7px;
          margin: 0 0 14px;
        }
        .offering-page__price strong {
          font: 800 clamp(25px, 3vw, 35px)/1 Arial, sans-serif;
          letter-spacing: -.065em;
        }
        .offering-page__price span {
          color: #806b74;
          font: 700 8px/1.4 Arial, sans-serif;
          letter-spacing: .1em;
        }
        .offering-page__description {
          min-height: 76px;
          margin: 0 0 15px;
          color: #393336;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 17px;
          line-height: 1.5;
        }
        .offering-page__includes-label {
          margin: 0 0 8px;
          font: 700 8px/1.4 Arial, sans-serif;
          letter-spacing: .13em;
        }
        .offering-page__list {
          display: grid;
          gap: 6px;
          margin: 0;
          padding: 0;
          list-style: none;
          color: #393336;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 15px;
          line-height: 1.35;
        }
        .offering-page__list li::before {
          content: "✳";
          display: inline-block;
          margin-right: 8px;
          color: #c17e9c;
          font-size: 10px;
        }
        .offering-page__note {
          margin: 16px 0 0;
          padding-top: 11px;
          border-top: 1px solid rgba(120, 91, 105, .2);
          color: #806b74;
          font: italic 12px/1.5 "Portfolio Caslon", Georgia, serif;
        }
        .offering-page__closing {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-top: 25px;
          padding: 20px 0 0;
          border-top: 1px solid #d8cdcf;
        }
        .offering-page__closing-copy h2 {
          margin: 0 0 5px;
          font: 700 22px/1.15 "Helvetica Neue", Helvetica, Arial, sans-serif;
          letter-spacing: -.045em;
        }

        .offering-page__closing p {
          max-width: 490px;
          margin: 0;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 18px;
          line-height: 1.5;
        }
        .offering-page__closing button {
          flex-shrink: 0;
          padding: 12px 17px;
          border: 1px solid #c99caf;
          border-radius: 3px;
          background: #f6e4ec;
          color: #38232d;
          font: 700 9px/1.2 Arial, sans-serif;
          letter-spacing: .12em;
          cursor: pointer;
          transition: background .18s ease, transform .18s ease;
        }
        .offering-page__closing button:hover {
          background: #efd2df;
          transform: translateY(-2px);
        }

        /* Porcelain and mother-of-pearl finish */
        .offering-page {
          position: relative;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 92% 4%, rgba(232, 211, 245, .38), transparent 34%),
            radial-gradient(ellipse at 4% 32%, rgba(255, 218, 235, .46), transparent 38%),
            radial-gradient(ellipse at 82% 88%, rgba(205, 231, 240, .3), transparent 34%),
            linear-gradient(145deg, #fffefd 0%, #fffafd 48%, #fbf9ff 100%);
        }

        .offering-page__topline {
          border-color: rgba(174, 145, 164, .35);
          color: #51434d;
        }

        .offering-page__hero {
          border-color: rgba(174, 145, 164, .32);
        }

        .offering-page__headline span {
          background: linear-gradient(
            105deg,
            #bd7898 0%,
            #e5b6ce 28%,
            #c9b9df 57%,
            #a9cbd4 78%,
            #d69ab7 100%
          );
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 1px 0 rgba(255,255,255,.9));
        }

        .offering-page__section-head {
          color: #493b45;
        }

        .offering-page__section-head span {
          color: #887486;
        }

        .offering-page__grid {
          gap: 12px;
          border: 0;
        }

        .offering-page__item {
          position: relative;
          overflow: hidden;
          border: 1px solid rgba(205, 174, 198, .58);
          border-radius: 12px;
          background:
            radial-gradient(ellipse at 8% 0%, rgba(255,255,255,.98), transparent 52%),
            linear-gradient(132deg,
              rgba(255,255,255,.97) 0%,
              rgba(251,239,246,.94) 35%,
              rgba(240,237,249,.92) 70%,
              rgba(235,246,247,.94) 100%);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.98),
            inset 0 -1px 0 rgba(205,181,204,.16),
            0 3px 12px rgba(143,112,143,.075);
          transition:
            transform 180ms ease,
            box-shadow 180ms ease,
            border-color 180ms ease;
        }

        .offering-page__item::before {
          content: "";
          position: absolute;
          inset: 0 0 auto;
          height: 3px;
          background: linear-gradient(
            90deg,
            rgba(255,255,255,.98),
            rgba(238,197,220,.85),
            rgba(210,201,235,.82),
            rgba(195,225,232,.8),
            rgba(255,255,255,.98)
          );
          opacity: .9;
          pointer-events: none;
        }

        .offering-page__item:hover {
          transform: translateY(-2px);
          border-color: rgba(190,151,181,.72);
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,1),
            0 7px 18px rgba(143,112,143,.12);
        }

        .offering-page__item--featured {
          background:
            radial-gradient(ellipse at 12% 0%, rgba(255,255,255,.98), transparent 56%),
            linear-gradient(135deg, #fffafd 0%, #f9eaf2 42%, #f0eafa 76%, #edf6f6 100%);
          border-color: rgba(210,165,190,.72);
        }

        .offering-page__item--flagship {
          background:
            radial-gradient(ellipse at 88% 0%, rgba(255,255,255,.98), transparent 55%),
            linear-gradient(135deg, #fdfaff 0%, #f0eaf7 42%, #e9eff7 72%, #edf6f4 100%);
          border-color: rgba(187,171,207,.72);
        }

        .offering-page__meta {
          color: #80677a;
        }

        .offering-page__name {
          color: #211b20;
          text-shadow: 0 1px 0 rgba(255,255,255,.85);
        }

        .offering-page__price {
          display: inline-flex;
          align-items: baseline;
          padding: 8px 11px;
          border: 1px solid rgba(211,184,204,.48);
          border-radius: 7px;
          background: linear-gradient(
            115deg,
            rgba(255,255,255,.92),
            rgba(250,231,241,.8) 38%,
            rgba(237,232,248,.8) 72%,
            rgba(232,244,246,.85)
          );
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.98),
            0 2px 5px rgba(143,112,143,.055);
        }

        .offering-page__price strong {
          background: linear-gradient(105deg, #382b36 0%, #94647f 52%, #596f7c 100%);
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          -webkit-text-fill-color: transparent;
        }

        .offering-page__price span {
          color: #806b7b;
        }

        .offering-page__includes-label {
          color: #51414c;
        }

        .offering-page__list li::before {
          color: #bd83a5;
          text-shadow: 0 0 5px rgba(224,190,218,.55);
        }

        .offering-page__note {
          border-color: rgba(174,145,164,.25);
          color: #806b7b;
        }

        .offering-page__closing {
          border-color: rgba(174,145,164,.35);
        }

        .offering-page__closing-copy h2 {
          color: #29212a;
        }

        .offering-page__closing button {
          padding: 13px 19px;
          border: 1px solid rgba(205,174,198,.7);
          border-radius: 7px;
          background: linear-gradient(
            125deg,
            rgba(255,255,255,.98) 0%,
            rgba(250,226,239,.94) 34%,
            rgba(231,224,246,.92) 63%,
            rgba(224,241,245,.94) 100%
          );
          color: #332b34;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.98),
            0 2px 7px rgba(143,112,143,.1);
          transition: transform 150ms ease, box-shadow 180ms ease, filter 180ms ease;
        }

        .offering-page__closing button:hover {
          background: linear-gradient(
            125deg,
            #fff 0%,
            #f8e3ef 38%,
            #ebe5f7 70%,
            #e5f2f5 100%
          );
          color: #332b34;
          box-shadow:
            inset 0 1px 0 white,
            0 4px 12px rgba(174,139,171,.17);
          transform: translateY(-2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .offering-page__item,
          .offering-page__closing button {
            transition: none;
          }
          .offering-page__item:hover,
          .offering-page__closing button:hover {
            transform: none;
          }
        }

        @media (max-width: 640px) {
          .offering-page { padding: 20px 17px 30px; }
          .offering-page__grid { grid-template-columns: 1fr; }
          .offering-page__description { min-height: 0; }
          .offering-page__closing {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div className="offering-page__topline">
        <span>CANDY APPLE — CREATIVE STUDIO</span>
        <span>WRITING · MESSAGING · STRATEGY</span>
      </div>

      <header className="offering-page__hero">
        <p className="offering-page__eyebrow">THE OFFERING / 001</p>
        <h1 className="offering-page__headline">
          Give your business a voice
          <br />
          <span>that moves people.</span>
        </h1>
        <p className="offering-page__intro">
          I make businesses easier to understand, harder to forget, and more
          compelling to choose. Through distinctive writing and thoughtful
          strategy, I help turn what makes you different into what makes people
          interested. I combine compelling copy with current SEO practices and
          digital marketing principles, shaping every word around what you want
          to achieve: attracting the right audience, building trust, and turning
          interest into action.
        </p>
      </header>

      <div className="offering-page__section-head">
        <p>WAYS TO WORK TOGETHER</p>
        <span>Four ways to make an impression</span>
      </div>

      <section className="offering-page__grid" aria-label="Services and pricing">
        {offerings.map((item) => (
          <article
            key={item.number}
            className={[
              'offering-page__item',
              item.featured ? 'offering-page__item--featured' : '',
              item.flagship ? 'offering-page__item--flagship' : '',
            ].join(' ')}
          >
            <div className="offering-page__meta">
              <span>{item.number} / {item.category}</span>
              {item.flagship && <span>THE COMPLETE PACKAGE</span>}
              {item.featured && <span>START HERE</span>}
            </div>
            <h2 className="offering-page__name">{item.name}</h2>
            <p className="offering-page__price">
              <strong>{item.price}</strong>
              <span>{item.unit}</span>
            </p>
            <p className="offering-page__description">{item.description}</p>
            <p className="offering-page__includes-label">WHAT'S INCLUDED</p>
            <ul className="offering-page__list">
              {item.includes.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <p className="offering-page__note">{item.note}</p>
          </article>
        ))}
      </section>

      <footer className="offering-page__closing">
        <div className="offering-page__closing-copy">
          <h2>Have a project in mind?</h2>
          <p>
            Tell me what you're working on and what kind of support you're
            looking for.
          </p>
        </div>
        <button type="button" onClick={onContact}>
          GET IN TOUCH ↗
        </button>
      </footer>
    </main>
  );
}
