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
