import { useState } from 'react';
import { campaignPosts } from './campaignPosts';

export default function MarketingBiz({
  onOpenPost,
}: {
  onOpenPost?: (index: number) => void;
}) {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  const openPost = (index: number) => {
    if (onOpenPost) onOpenPost(index);
    else setSelectedPost(index);
  };

  const selected =
    selectedPost === null ? null : campaignPosts[selectedPost];

  return (
    <main className="marketing-biz">
      <style>{`
        .marketing-biz {
          min-height: 100%;
          background: #fff;
          color: #171717;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        }
        .marketing-biz * { box-sizing: border-box; }

        .marketing-biz .mb-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 26px 42px 38px;
        }
        .marketing-biz .mb-micro {
          margin: 0;
          color: #927d85;
          font: 9px/1.6 "Courier New", monospace;
          letter-spacing: .11em;
          text-transform: uppercase;
        }
        .marketing-biz .mb-topline {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding-bottom: 12px;
          border-bottom: 1px solid #e8e0e3;
        }

        .marketing-biz .mb-hero {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          gap: 48px;
          align-items: end;
          padding: 36px 0 30px;
        }
        .marketing-biz .mb-heading {
          max-width: 620px;
          margin: 0;
          font-size: clamp(48px, 6.2vw, 76px);
          line-height: .91;
          letter-spacing: -.075em;
          font-weight: 750;
        }
        .marketing-biz .mb-intro-label {
          margin-bottom: 10px;
        }
        .marketing-biz .mb-intro {
          max-width: 390px;
          margin: 0;
          color: #51494d;
          font-size: 15px;
          line-height: 1.55;
          letter-spacing: -.02em;
        }

        .marketing-biz .mb-campaign {
          padding: 26px 30px 28px;
          background: #f8eaf0;
        }
        .marketing-biz .mb-campaign-head {
          display: flex;
          justify-content: space-between;
          gap: 14px;
        }
        .marketing-biz .mb-campaign-layout {
          display: grid;
          grid-template-columns: 1fr .82fr;
          gap: 32px;
          align-items: center;
          margin-top: 18px;
        }
        .marketing-biz .mb-campaign-title {
          margin: 0 0 20px;
          font-size: clamp(48px, 6.3vw, 78px);
          line-height: .84;
          letter-spacing: -.085em;
          font-weight: 750;
        }
        .marketing-biz .mb-campaign-title span {
          display: block;
        }
        .marketing-biz .mb-campaign-copy {
          max-width: 420px;
          margin: 0;
          color: #51464b;
          font-size: 14px;
          line-height: 1.55;
        }
        .marketing-biz .mb-campaign-note {
          margin: 18px 0 0;
          color: #927783;
          font: 9px/1.7 "Courier New", monospace;
          letter-spacing: .1em;
          text-transform: uppercase;
        }
        .marketing-biz .mb-campaign-image {
          display: block;
          width: 100%;
          height: auto;
          max-height: 390px;
          object-fit: contain;
          object-position: center;
        }

        .marketing-biz .mb-section {
          margin-top: 34px;
        }
        .marketing-biz .mb-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
          padding-bottom: 10px;
          border-bottom: 1px solid #e4dcdf;
        }
        .marketing-biz .mb-section-heading h2 {
          margin: 0;
          font-size: 19px;
          line-height: 1.2;
          font-weight: 650;
          letter-spacing: -.045em;
        }
        .marketing-biz .mb-posts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 34px;
        }
        .marketing-biz .mb-post {
          display: grid;
          grid-template-columns: 30px 1fr 20px;
          gap: 10px;
          align-items: center;
          width: 100%;
          padding: 15px 0;
          border: 0;
          border-bottom: 1px solid #eee8ea;
          background: transparent;
          color: #171717;
          text-align: left;
          cursor: pointer;
        }
        .marketing-biz .mb-post-number,
        .marketing-biz .mb-post-arrow {
          color: #a17d8c;
          font: 10px "Courier New", monospace;
        }
        .marketing-biz .mb-post h3 {
          margin: 0;
          font-size: 19px;
          line-height: 1.15;
          letter-spacing: -.045em;
          font-weight: 650;
        }
        .marketing-biz .mb-post-type {
          display: block;
          margin-top: 5px;
          color: #927783;
          font: 8px "Courier New", monospace;
          letter-spacing: .08em;
        }
        .marketing-biz .mb-post-arrow {
          font-size: 16px;
          text-align: right;
          transition: transform .2s ease;
        }
        .marketing-biz .mb-post:hover h3 {
          color: #a15f7c;
        }
        .marketing-biz .mb-post:hover .mb-post-arrow {
          transform: translate(3px, -3px);
        }
        .marketing-biz .mb-post:focus-visible {
          outline: 2px solid #b98da0;
          outline-offset: 3px;
        }

        .marketing-biz .mb-inline-detail {
          margin-top: 18px;
          padding: 22px;
          background: #faeef3;
        }
        .marketing-biz .mb-inline-detail h3 {
          margin: 10px 0;
          font-size: 30px;
          letter-spacing: -.06em;
        }
        .marketing-biz .mb-inline-detail p {
          font-size: 14px;
          line-height: 1.55;
        }
        .marketing-biz .mb-inline-close {
          float: right;
          padding: 5px 9px;
          border: 1px solid #d9c1cb;
          background: transparent;
          font: 9px "Courier New", monospace;
          text-transform: uppercase;
          cursor: pointer;
        }

        .marketing-biz .mb-b2b {
          margin-top: 42px;
        }
        .marketing-biz .mb-b2b-heading {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 20px;
          padding-bottom: 11px;
          border-bottom: 1px solid #e4dcdf;
        }
        .marketing-biz .mb-b2b-heading h2 {
          margin: 0;
          font-size: 19px;
          letter-spacing: -.04em;
        }
        .marketing-biz .mb-articles {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: 34px;
        }
        .marketing-biz .mb-article {
          display: grid;
          grid-template-columns: 30px 1fr 20px;
          gap: 10px;
          align-items: center;
          padding: 17px 0;
          border-bottom: 1px solid #eee8ea;
          color: #171717;
          text-decoration: none;
        }
        .marketing-biz .mb-article-number,
        .marketing-biz .mb-article-arrow {
          color: #a17d8c;
          font: 10px "Courier New", monospace;
        }
        .marketing-biz .mb-article h3 {
          margin: 0;
          font-size: 17px;
          line-height: 1.2;
          letter-spacing: -.04em;
          font-weight: 650;
        }
        .marketing-biz .mb-article-type {
          display: block;
          margin-top: 6px;
          color: #927783;
          font: 8px "Courier New", monospace;
          letter-spacing: .08em;
        }
        .marketing-biz .mb-article-arrow {
          font-size: 16px;
          text-align: right;
          transition: transform .2s ease;
        }
        .marketing-biz .mb-article:hover h3 {
          color: #a15f7c;
        }
        .marketing-biz .mb-article:hover .mb-article-arrow {
          transform: translate(3px, -3px);
        }
        .marketing-biz .mb-article:focus-visible {
          outline: 2px solid #b98da0;
          outline-offset: 3px;
        }
        .marketing-biz .mb-footer {
          display: flex;
          justify-content: space-between;
          gap: 14px;
          padding-top: 14px;
        }

        @media (max-width: 760px) {
          .marketing-biz .mb-inner { padding: 22px 24px 30px; }
          .marketing-biz .mb-hero {
            grid-template-columns: 1fr;
            gap: 20px;
            padding: 28px 0;
          }
          .marketing-biz .mb-heading { font-size: clamp(44px, 10vw, 68px); }
          .marketing-biz .mb-campaign-layout {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .marketing-biz .mb-campaign-image {
            max-height: 420px;
          }
          .marketing-biz .mb-posts, .marketing-biz .mb-articles { grid-template-columns: 1fr; }
        }
        @media (max-width: 460px) {
          .marketing-biz .mb-topline,
          .marketing-biz .mb-campaign-head,
          .marketing-biz .mb-b2b,
          .marketing-biz .mb-footer {
            flex-wrap: wrap;
          }
          .marketing-biz .mb-campaign { padding: 22px; }
        }
      `}</style>

      <div className="mb-inner">
        <div className="mb-topline">
          <p className="mb-micro">KAYA CARMEN / SELECTED WORK</p>
          <p className="mb-micro">WORDPLAY CREATIVE · 2026—27</p>
        </div>

        <header className="mb-hero">
          <h1 className="mb-heading">MARKETING &amp; B2B WORK</h1>
          <div>
            <p className="mb-micro mb-intro-label">MY WORK AT WORDPLAY CREATIVE</p>
            <p className="mb-intro">
              I research, write, and edit B2B blogs, web copy, and LinkedIn
              marketing. I also develop campaigns from the first idea to
              the final copy.
            </p>
          </div>
        </header>

        <section className="mb-campaign">
          <div className="mb-campaign-head">
            <p className="mb-micro">01 / FEATURED CAMPAIGN CONCEPT</p>
            <p className="mb-micro">FEBRUARY 2027 · LINKEDIN</p>
          </div>

          <div className="mb-campaign-layout">
            <div>
              <h2 className="mb-campaign-title">
                DATING <span>YOUR CONTENT.</span>
              </h2>
              <p className="mb-campaign-copy">
                How buyers fall for a brand: first impressions, lasting trust.
                An eight-part campaign exploring brand voice, positioning,
                website copy, and credibility through the language of dating.
              </p>
              <p className="mb-campaign-note">
                Five selected posts · February 2027
              </p>
            </div>

            <img
              className="mb-campaign-image"
              src="/campaign/february-candy-hearts.png"
              alt="February campaign artwork"
            />
          </div>
        </section>

        <section className="mb-section">
          <div className="mb-section-heading">
            <h2>Selected campaign posts</h2>
            <span className="mb-micro">READ THE COPY ↗</span>
          </div>

          {selected && (
            <div className="mb-inline-detail">
              <button
                className="mb-inline-close"
                onClick={() => setSelectedPost(null)}
              >
                Close ×
              </button>
              <p className="mb-micro">{selected.date} / {selected.type}</p>
              <h3>{selected.title}</h3>
              {selected.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}

          <div className="mb-posts">
            {campaignPosts.map((post, index) => (
              <button
                className="mb-post"
                key={post.number}
                onClick={() => openPost(index)}
                aria-label={`Open campaign concept: ${post.title}`}
              >
                <span className="mb-post-number">{post.number}</span>
                <span>
                  <h3>{post.title}</h3>
                  <span className="mb-post-type">{post.type}</span>
                </span>
                <span className="mb-post-arrow">↗</span>
              </button>
            ))}
          </div>
        </section>

        <section className="mb-b2b">
          <div className="mb-b2b-heading">
            <h2>B2B editorial</h2>
            <p className="mb-micro">PUBLISHED WORK · GLOFOX</p>
          </div>

          <div className="mb-articles">
            <a
              className="mb-article"
              href="https://www.glofox.com/blog/fitness-class-cancellation-policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mb-article-number">01</span>
              <span>
                <h3>How to Handle Last-Minute Cancellations in Fitness Classes</h3>
                <span className="mb-article-type">FITNESS INDUSTRY / OPERATIONS</span>
              </span>
              <span className="mb-article-arrow">↗</span>
            </a>

            <a
              className="mb-article"
              href="https://www.glofox.com/blog/fitness-studio-member-retention/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mb-article-number">02</span>
              <span>
                <h3>Fitness Studio Member Retention: The First 90 Days</h3>
                <span className="mb-article-type">FITNESS INDUSTRY / RETENTION</span>
              </span>
              <span className="mb-article-arrow">↗</span>
            </a>

            <a
              className="mb-article"
              href="https://www.glofox.com/blog/dance-studio-software/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mb-article-number">03</span>
              <span>
                <h3>Dance Studio Software: Managing Bookings, Payments and Classes</h3>
                <span className="mb-article-type">SOFTWARE / DANCE STUDIOS</span>
              </span>
              <span className="mb-article-arrow">↗</span>
            </a>

            <a
              className="mb-article"
              href="https://www.glofox.com/blog/reducing-churn/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mb-article-number">04</span>
              <span>
                <h3>Reducing Churn in Your Gym</h3>
                <span className="mb-article-type">FITNESS INDUSTRY / MEMBER RETENTION</span>
              </span>
              <span className="mb-article-arrow">↗</span>
            </a>

            <a
              className="mb-article"
              href="https://driveonramp.com/why-tailored-products-are-the-future-of-fi/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mb-article-number">05</span>
              <span>
                <h3>Why Tailored Products Are the Future of F&I</h3>
                <span className="mb-article-type">AUTOMOTIVE / F&I STRATEGY · ONRAMP</span>
              </span>
              <span className="mb-article-arrow">↗</span>
            </a>

            <a
              className="mb-article"
              href="https://driveonramp.com/how-included-roadside-assistance-improves-customer-retention/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="mb-article-number">06</span>
              <span>
                <h3>Roadside, Reconsidered: Why Included Assistance Is a Retention Tool</h3>
                <span className="mb-article-type">AUTOMOTIVE / CUSTOMER RETENTION · ONRAMP</span>
              </span>
              <span className="mb-article-arrow">↗</span>
            </a>
          </div>
        </section>

        <footer className="mb-footer">
          <p className="mb-micro">RESEARCH · STRATEGY · CONCEPT · COPY</p>
          <p className="mb-micro">KAYA CARMEN</p>
        </footer>
      </div>
    </main>
  );
}
