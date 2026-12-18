import { useState } from 'react';
import { site } from '../../content';

const businessServices = [
  {
    number: '01',
    title: 'WEBSITE & LANDING PAGE COPY',
    description: 'Website pages, landing pages, and persuasive copy that makes your offer clear and compelling.',
  },
  {
    number: '02',
    title: 'BRAND VOICE & MESSAGING',
    description: 'Brand positioning, messaging, tone of voice, and creative concepts that make you recognisable.',
  },
  {
    number: '03',
    title: 'SEO & EDITORIAL CONTENT',
    description: 'Search-informed blogs, articles, and long-form content that attract the right readers.',
  },
  {
    number: '04',
    title: 'CONTENT & DIGITAL STRATEGY',
    description: 'Thoughtful content planning and digital strategy built around your audience and business goals.',
  },
];

const creativeServices = [
  {
    number: '01',
    title: 'EDITORIAL & CULTURAL WRITING',
    description: 'Essays, criticism, features, and considered writing about film, fashion, beauty, and culture.',
  },
  {
    number: '02',
    title: 'CREATIVE COMMISSIONS',
    description: 'Original writing, concepts, and projects shaped around a publication, idea, or creative brief.',
  },
  {
    number: '03',
    title: 'BRAND & PUBLICATION COLLABORATIONS',
    description: 'Distinctive editorial work for brands and publications with a point of view.',
  },
  {
    number: '04',
    title: 'LONG-FORM & LITERARY PROJECTS',
    description: 'Long-form work, literary projects, and collaborations that leave room for a singular voice.',
  },
];

export default function LetterPanel() {
  const [activeTab, setActiveTab] = useState<'business' | 'creative'>('business');

  const isBusiness = activeTab === 'business';
  const services = isBusiness ? businessServices : creativeServices;
  const emailSubject = isBusiness ? 'Business inquiry' : 'Creative inquiry';

  return (
    <main className="contact-page">
      <style>{`
        @font-face {
          font-family: "Contact Caslon";
          src: url("/fonts/Adobe Caslon Regular.otf") format("opentype");
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        @font-face {
          font-family: "Contact Caslon";
          src: url("/fonts/Adobe Caslon Italic.otf") format("opentype");
          font-style: italic;
          font-weight: 400;
          font-display: swap;
        }

        @font-face {
          font-family: "Contact Arial Narrow";
          src: url("/fonts/Arial%20Narrow.ttf") format("truetype");
          font-style: normal;
          font-weight: 400;
          font-display: swap;
        }

        @font-face {
          font-family: "Contact Arial Narrow";
          src: url("/fonts/Arial%20Narrow%20Bold.ttf") format("truetype");
          font-style: normal;
          font-weight: 700;
          font-display: swap;
        }

        .contact-page {
          min-height: 100%;
          background: #fff;
          color: #171717;
          font-family: "Contact Arial Narrow", "Arial Narrow", Arial, sans-serif;
        }

        .contact-page * {
          box-sizing: border-box;
        }

        .contact-page__masthead {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 15px 30px;
          border-bottom: 1px solid rgb(0 0 0 / 20%);
          font-size: 10px;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .contact-page__masthead p {
          margin: 0;
        }

        .contact-page__top {
          padding: 20px 30px 0;
        }

        .contact-page__top-action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 12px 17px;
          background: #f6dce9;
          color: #171717;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: .1em;
          text-decoration: none;
          text-transform: uppercase;
          transition: background .18s ease;
        }

        .contact-page__top-action:hover {
          background: #edc2d5;
        }

        .contact-page__tabs {
          display: flex;
          align-items: flex-end;
          gap: 5px;
          margin: 24px 30px 0;
          border-bottom: 1px solid #d9c7cf;
        }

        .contact-page__tab {
          position: relative;
          padding: 12px 17px 11px;
          border: 1px solid #d9c7cf;
          border-bottom: 0;
          border-radius: 8px 8px 0 0;
          background: linear-gradient(180deg, #f5e9ee 0%, #eddee5 100%);
          color: #806b75;
          cursor: pointer;
          font: 700 9px/1.2 "Contact Arial Narrow", Arial, sans-serif;
          letter-spacing: .10em;
          text-transform: uppercase;
          transition: background 180ms ease, color 180ms ease;
        }

        .contact-page__tab[aria-selected="true"] {
          z-index: 2;
          margin-bottom: -1px;
          padding-top: 14px;
          padding-bottom: 12px;
          border-color: #d9c7cf;
          background: #fff;
          color: #171717;
        }

        .contact-page__tab:hover {
          background: linear-gradient(180deg, #fff8fb 0%, #f7eaf0 100%);
          color: #a65f7d;
        }

        .contact-page__tab[aria-selected="true"]:hover {
          background: #fff;
          color: #171717;
        }

        .contact-page__hero {
          padding: 28px 30px 29px;
        }

        .contact-page__eyebrow,
        .contact-page__section-label {
          margin: 0;
          font: 700 10px/1.5 "Contact Arial Narrow", Arial, sans-serif;
          letter-spacing: .13em;
          text-transform: uppercase;
        }

        .contact-page__eyebrow {
          margin-bottom: 13px;
          color: rgb(0 0 0 / 48%);
        }

        .contact-page__headline {
          max-width: 570px;
          margin: 0 0 17px;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(39px, 6vw, 57px);
          font-weight: 500;
          line-height: 1;
          letter-spacing: -.065em;
        }

        .contact-page__headline-italic {
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-style: italic;
          font-weight: 500;
          letter-spacing: -.065em;
        }

        .contact-page__intro {
          max-width: 530px;
          margin: 0;
          font-size: 19px;
          line-height: 1.5;
        }

        .contact-page__highlight {
          display: inline;
          padding: .025em .22em .075em;
          border-radius: .42em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        .contact-page__highlight-pink {
          background: #f6dce9;
        }

        .contact-page__highlight-lavender {
          background: #e9e3f5;
        }

        .contact-page__highlight-butter {
          background: #f7edc9;
        }

        .contact-page__highlight-blue {
          background: #dceaf3;
        }

        .contact-page__services {
          padding: 23px 30px 26px;
          border-top: 1px solid rgb(0 0 0 / 20%);
          border-bottom: 1px solid rgb(0 0 0 / 20%);
        }

        .contact-page__services-heading {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 19px;
        }

        .contact-page__service-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: 30px;
          row-gap: 21px;
        }

        .contact-page__service {
          min-width: 0;
        }

        .contact-page__service-number {
          display: block;
          margin-bottom: 7px;
          color: rgb(0 0 0 / 45%);
          font-size: 11px;
        }

        .contact-page__service h3 {
          margin: 0 0 5px;
          font: 700 12px/1.35 "Contact Arial Narrow", Arial, sans-serif;
          letter-spacing: .06em;
        }

        .contact-page__service p {
          margin: 0;
          color: rgb(0 0 0 / 72%);
          font-size: 16px;
          line-height: 1.4;
        }

        .contact-page__closing {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          padding: 23px 30px 20px;
        }

        .contact-page__closing-copy {
          max-width: 350px;
        }

        .contact-page__closing h2 {
          margin: 0 0 8px;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: 26px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: -.055em;
        }

        .contact-page__closing p {
          margin: 0;
          font-size: 16px;
          line-height: 1.45;
        }

        .contact-page__email {
          display: inline-flex;
          flex: 0 0 auto;
          align-items: center;
          justify-content: center;
          padding: 12px 15px;
          border: 1px solid #171717;
          background: #171717;
          color: #fff;
          font: 700 10px/1.3 "Contact Arial Narrow", Arial, sans-serif;
          letter-spacing: .08em;
          text-decoration: none;
          text-transform: uppercase;
          transition: background .18s ease, color .18s ease;
        }

        .contact-page__email:hover {
          background: #f6dce9;
          color: #171717;
        }

        .contact-page__links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 17px 30px 19px;
          border-top: 1px solid rgb(0 0 0 / 20%);
        }

        .contact-page__links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 43px;
          padding: 11px 16px;
          border: 1px solid rgb(0 0 0 / 65%);
          color: #171717;
          font: 700 11px/1.3 "Contact Arial Narrow", Arial, sans-serif;
          letter-spacing: .07em;
          text-decoration: none;
          text-transform: uppercase;
          transition: background .18s ease;
        }

        .contact-page__links a:hover {
          background: #f6dce9;
        }

        .contact-page__invitation {
          padding: 23px 30px 26px;
          border-top: 1px solid rgb(0 0 0 / 20%);
        }

        .contact-page__invitation h2 {
          max-width: 470px;
          margin: 0 0 10px;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(27px, 4vw, 35px);
          font-weight: 600;
          line-height: 1;
          letter-spacing: -.06em;
        }

        .contact-page__invitation p {
          max-width: 490px;
          margin: 0;
          font-size: 18px;
          line-height: 1.5;
        }

        .contact-page__footer {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          padding: 16px 30px;
          border-top: 1px solid rgb(0 0 0 / 20%);
          color: rgb(0 0 0 / 50%);
          font-size: 10px;
          letter-spacing: .12em;
          text-transform: uppercase;
        }

        .contact-page__footer span {
          display: block;
        }

        @media (max-width: 520px) {
          .contact-page__masthead {
            padding: 14px 20px;
          }

          .contact-page__top {
            padding: 18px 20px 0;
          }

          .contact-page__tabs {
            margin-right: 20px;
            margin-left: 20px;
          }

          .contact-page__hero {
            padding: 25px 20px 26px;
          }

          .contact-page__headline {
            font-size: clamp(37px, 10vw, 49px);
          }

          .contact-page__intro {
            font-size: 18px;
          }

          .contact-page__services {
            padding: 21px 20px 24px;
          }

          .contact-page__services-heading {
            flex-direction: column;
            gap: 3px;
          }

          .contact-page__service-list {
            column-gap: 14px;
            row-gap: 19px;
          }

          .contact-page__service h3 {
            font-size: 11px;
          }

          .contact-page__service p {
            font-size: 15px;
          }

          .contact-page__closing {
            align-items: flex-start;
            flex-direction: column;
            padding: 22px 20px 19px;
            gap: 14px;
          }

          .contact-page__links {
            padding: 16px 20px 18px;
          }

          .contact-page__links a {
            flex: 1 1 auto;
          }

          .contact-page__invitation {
            padding: 22px 20px 24px;
          }

          .contact-page__footer {
            padding: 15px 20px;
          }
        }

        /* Contact: porcelain and mother-of-pearl finish */
        .contact-page {
          position: relative;
          isolation: isolate;
          background:
            radial-gradient(ellipse at 92% 4%, rgba(232, 211, 245, .34), transparent 34%),
            radial-gradient(ellipse at 4% 32%, rgba(255, 218, 235, .42), transparent 38%),
            radial-gradient(ellipse at 82% 88%, rgba(205, 231, 240, .24), transparent 34%),
            linear-gradient(145deg, #fffefd 0%, #fffafd 48%, #fbf9ff 100%);
        }

        .contact-page__top-action,
        .contact-page__email,
        .contact-page__links a {
          border: 1px solid rgba(205, 174, 198, .55);
          border-radius: 7px;
          background:
            linear-gradient(125deg,
              rgba(255,255,255,.98) 0%,
              rgba(250,226,239,.92) 34%,
              rgba(231,224,246,.88) 63%,
              rgba(224,241,245,.9) 100%);
          color: #332b34;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.98),
            0 2px 7px rgba(143,112,143,.09);
          transition: transform 150ms ease, box-shadow 180ms ease, filter 180ms ease;
        }

        .contact-page__top-action:hover,
        .contact-page__email:hover,
        .contact-page__links a:hover {
          background:
            linear-gradient(125deg,
              #fff 0%,
              #f8e3ef 38%,
              #ebe5f7 70%,
              #e5f2f5 100%);
          color: #332b34;
          box-shadow:
            inset 0 1px 0 white,
            0 3px 10px rgba(174,139,171,.15);
        }

        .contact-page__tabs {
          gap: 7px;
          border-bottom: 1px solid rgba(190,166,186,.35);
        }

        .contact-page__tab {
          border: 1px solid transparent;
          border-radius: 7px 7px 0 0;
          background: rgba(246,239,245,.58);
          color: #827783;
        }

        .contact-page__tab[aria-selected="true"] {
          border-color: rgba(210,187,207,.5);
          background: linear-gradient(135deg, #fff 0%, #fff8fc 55%, #f7f5fc 100%);
          box-shadow: inset 0 1px 0 white, 0 -2px 8px rgba(228,207,225,.12);
          color: #332b34;
        }

        .contact-page__tab:hover,
        .contact-page__tab[aria-selected="true"]:hover {
          background: linear-gradient(135deg, #fff 0%, #f9eaf3 55%, #f1edf9 100%);
          color: #665264;
        }

        .contact-page__highlight-pink {
          background: linear-gradient(110deg, #f8e1ec, #f4e5f1);
        }

        .contact-page__highlight-lavender {
          background: linear-gradient(110deg, #eee8f7, #e8e9f6);
        }

        .contact-page__highlight-blue {
          background: linear-gradient(110deg, #e3f0f4, #edf4f5);
        }

        .contact-page__highlight-butter {
          background: linear-gradient(110deg, #f8f0d9, #f8eedf);
        }

        .contact-page__services,
        .contact-page__links,
        .contact-page__invitation,
        .contact-page__footer {
          border-color: rgba(177,157,172,.27);
        }

      `}</style>

      <div className="contact-page__top">
        <a
          href={`mailto:${site.contact}?subject=${encodeURIComponent(emailSubject)}`}
          className="contact-page__top-action"
        >
          EMAIL ME ↗
        </a>
      </div>

      <nav className="contact-page__tabs" aria-label="Choose the type of inquiry">
        <button
          type="button"
          className="contact-page__tab"
          aria-selected={isBusiness}
          onClick={() => setActiveTab('business')}
        >
          BUSINESS
        </button>
        <button
          type="button"
          className="contact-page__tab"
          aria-selected={!isBusiness}
          onClick={() => setActiveTab('creative')}
        >
          CREATIVE
        </button>
      </nav>

      <header className="contact-page__hero">
        <h1 className="contact-page__headline">
          {isBusiness ? (
            <>
              Give your business
              <br />
              a <span className="contact-page__headline-italic">voice that moves people.</span>
            </>
          ) : (
            <>
              Have a project
              <br />
              with a <span className="contact-page__headline-italic">pulse?</span>
            </>
          )}
        </h1>

        {isBusiness ? (
          <p className="contact-page__intro">
            I make businesses easier to understand, <span className="contact-page__highlight contact-page__highlight-pink">harder to forget</span>, and more
            compelling to choose. Through <span className="contact-page__highlight contact-page__highlight-lavender">distinctive writing</span> and thoughtful
            strategy, I help turn what makes you different into what makes people
            interested. I combine compelling copy with current SEO practices and
            digital marketing principles, shaping every word around what you want
            to achieve: <span className="contact-page__highlight contact-page__highlight-pink">attracting the right audience</span>, <span className="contact-page__highlight contact-page__highlight-lavender">building trust</span>, and <span className="contact-page__highlight contact-page__highlight-butter">turning interest into action.</span>
          </p>
        ) : (
          <p className="contact-page__intro">
            I am interested in writing with a <span className="contact-page__highlight contact-page__highlight-pink">distinct point of view</span>: work that
            gets under the surface of things, finds <span className="contact-page__highlight contact-page__highlight-lavender">beauty in unexpected places</span>,
            and gives people something worth thinking about. I welcome
            <span className="contact-page__highlight contact-page__highlight-pink"> editorial commissions</span>,
            <span className="contact-page__highlight contact-page__highlight-lavender"> cultural projects</span>,
            creative collaborations, and ideas that need a <span className="contact-page__highlight contact-page__highlight-butter">singular voice.</span>
          </p>
        )}
      </header>

      <section className="contact-page__services">
        <div className="contact-page__services-heading">
          <p className="contact-page__section-label">
            {isBusiness ? 'BUSINESS SERVICES' : 'CREATIVE PROJECTS'}
          </p>
          <p className="contact-page__section-label">
            {isBusiness ? 'THE OFFER / 01—04' : 'AREAS OF INTEREST / 01—04'}
          </p>
        </div>

        <div className="contact-page__service-list">
          {services.map((service) => (
            <article className="contact-page__service" key={service.number}>
              <span className="contact-page__service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-page__closing">
        <div className="contact-page__closing-copy">
          <h2>
            {isBusiness
              ? <>Let's make something <span className="contact-page__highlight contact-page__highlight-pink">people remember.</span></>
              : <>Let's make something <span className="contact-page__highlight contact-page__highlight-lavender">worth reading.</span></>}
          </h2>
          <p>
            {isBusiness
              ? "Tell me what you're working on, what you need, and where you'd like to take it. We can start with a conversation."
              : "Have a commission, publication, collaboration, or an idea you'd like to discuss? I'd love to hear about it."}
          </p>
        </div>

        <a
          href={`mailto:${site.contact}?subject=${encodeURIComponent(emailSubject)}`}
          className="contact-page__email"
        >
          {isBusiness ? 'BUSINESS INQUIRY ↗' : 'CREATIVE INQUIRY ↗'}
        </a>
      </section>

      <nav className="contact-page__links" aria-label="Contact links">
        <a href={`mailto:${site.contact}`}>{site.contact} ↗</a>
        <a
          href="https://www.linkedin.com/in/kaya-carmen-7105943a6/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LINKEDIN ↗
        </a>
      </nav>

      <section className="contact-page__invitation">
        <h2>
          Not sure where to <span className="contact-page__headline-italic">start?</span>
        </h2>
        <p>
          Tell me what you're hoping to achieve. I'll help you figure out what
          you need, what I'd recommend, and how I can help you get there.
        </p>
      </section>

      <footer className="contact-page__footer">
        <span>OPEN FOR COMMISSIONS &amp; COLLABORATIONS</span>
        <span>{site.name} © 2026</span>
      </footer>
    </main>
  );
}
