import { useEffect, useState } from 'react';
import { campaignPosts } from './campaignPosts';
import PublishedArticles from './PublishedArticles';

export default function MarketingBiz({
  onOpenPost,
  focusSection,
}: {
  onOpenPost?: (index: number) => void;
  focusSection?: string | null;
}) {
  const [selectedPost, setSelectedPost] = useState<number | null>(null);

  useEffect(() => {
    if (!focusSection) return;
    const timer = window.setTimeout(() => {
      document.getElementById(focusSection)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusSection]);

  const openPost = (index: number) => {
    if (onOpenPost) onOpenPost(index);
    else setSelectedPost(index);
  };

  const selected =
    selectedPost === null ? null : campaignPosts[selectedPost];

  return (
    <main className="marketing-biz">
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

        @font-face {
          font-family: "Portfolio Cento";
          src: url("/fonts/Cento%20Condensed%20Bold.ttf") format("truetype");
          font-style: normal;
          font-weight: 700;
          font-display: swap;
        }

        @font-face {
          font-family: "Portfolio Caslon";
          src: url("/fonts/Adobe%20Caslon%20Italic.otf") format("opentype");
          font-style: italic;
          font-weight: 400;
          font-display: swap;
        }

        .marketing-biz {
          min-height: 100%;
          background: #fff;
          color: #171717;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
        }

        .marketing-biz * {
          box-sizing: border-box;
        }

        .marketing-biz .mb-inner {
          max-width: 1120px;
          margin: 0 auto;
          padding: 30px 42px 42px;
        }

        .marketing-biz .mb-hero {
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          gap: 48px;
          align-items: start;
          padding: 18px 0 42px;
        }

        .marketing-biz .mb-heading {
          max-width: 650px;
          margin: 0;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
          font-size: clamp(40px, 4.9vw, 60px);
          line-height: .94;
          letter-spacing: -.075em;
          font-weight: 800;
          text-wrap: balance;
        }

        .marketing-biz .mb-impossible {
          position: relative;
          display: inline-grid;
          vertical-align: baseline;
          white-space: nowrap;
          isolation: isolate;
          padding: 0 .055em .045em .025em;
          margin-left: -.025em;
        }

        .marketing-biz .mb-impossible::before {
          content: "";
          position: absolute;
          z-index: -1;
          left: -.045em;
          right: -.055em;
          top: .08em;
          bottom: .015em;
          border-radius: .13em;
          background: linear-gradient(
            105deg,
            rgba(155, 160, 255, .38),
            rgba(183, 177, 255, .46),
            rgba(150, 169, 255, .34)
          );
          transform: scaleX(0);
          transform-origin: left center;
          animation: mb-selection-reveal .85s cubic-bezier(.22,1,.36,1) .55s forwards;
        }

        .marketing-biz .mb-impossible-word {
          display: inline-block;
          position: relative;
          z-index: 1;
          white-space: nowrap;
          font-family: "Portfolio Caslon", Georgia, serif;
          font-style: normal;
          font-weight: 400;
          letter-spacing: 0;
          animation: mb-word-italic .45s cubic-bezier(.22,1,.36,1) 1.85s forwards;
        }

        .marketing-biz .mb-selection-handle {
          position: absolute;
          z-index: 4;
          top: .83em;
          width: 2px;
          height: 17px;
          border-radius: 2px;
          background: #777be8;
          opacity: 0;
          pointer-events: none;
          animation: mb-handle-cycle 1.05s ease  .85s forwards;
        }

        .marketing-biz .mb-selection-handle::after {
          content: "";
          position: absolute;
          bottom: -4px;
          left: -3px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #777be8;
          box-shadow: 0 0 0 1px rgba(255,255,255,.8);
        }

        .marketing-biz .mb-selection-handle-start {
          left: -.045em;
        }

        .marketing-biz .mb-selection-handle-end {
          right: -.055em;
          animation-delay: .95s;
        }

        .marketing-biz .mb-format-toolbar {
          position: absolute;
          z-index: 5;
          left: 50%;
          top: -.78em;
          display: flex;
          align-items: center;
          gap: 3px;
          padding: 4px;
          border: 1px solid rgba(40, 38, 48, .1);
          border-radius: 8px;
          background: rgba(255,255,255,.97);
          box-shadow: 0 3px 12px rgba(35, 30, 50, .16);
          color: #292832;
          font-family: -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 11px;
          line-height: 1;
          opacity: 0;
          transform: translate(-50%, 5px) scale(.96);
          pointer-events: none;
          animation: mb-toolbar-cycle 1.1s cubic-bezier(.22,1,.36,1) 1s forwards;
        }

        .marketing-biz .mb-impossible.is-italic .mb-format-toolbar {
          opacity: 0;
          transform: translate(-50%, -4px) scale(.98);
          pointer-events: none;
        }

        .marketing-biz .mb-impossible.is-italic .mb-selection-handle {
          opacity: 0;
        }

        .marketing-biz .mb-format-option {
          min-width: 22px;
          padding: 5px 6px;
          border-radius: 4px;
          text-align: center;
        }

        .marketing-biz .mb-format-option-bold {
          font-weight: 800;
        }

        .marketing-biz .mb-format-option-italic {
          border: 0;
          background: transparent;
          color: inherit;
          font-family: Georgia, serif;
          font-size: 13px;
          font-style: italic;
          cursor: pointer;
        }

        .marketing-biz .mb-format-option-italic:hover {
          background: #e8e8ff;
          color: #5559c9;
        }

        .marketing-biz .mb-format-option-active {
          background: #e8e8ff;
          color: #5559c9;
          animation: mb-italic-option .65s ease 1.2s forwards;
        }

        @keyframes mb-handle-appear {
          from { opacity: 0; transform: translateY(-3px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes mb-toolbar-appear {
          from { opacity: 0; transform: translate(-50%, 5px) scale(.96); }
          to { opacity: 1; transform: translate(-50%, 0) scale(1); }
        }

        @keyframes mb-selection-reveal {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }

        @keyframes mb-word-italic {
          from { font-style: normal; }
          to { font-style: italic; }
        }

        @keyframes mb-handle-cycle {
          0%, 12% { opacity: 0; }
          25%, 70% { opacity: 1; }
          100% { opacity: 0; }
        }

        @keyframes mb-toolbar-cycle {
          0% { opacity: 0; transform: translate(-50%, 5px) scale(.96); }
          15%, 65% { opacity: 1; transform: translate(-50%, 0) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -4px) scale(.98); }
        }

        @keyframes mb-italic-option {
          0%, 25% { background: #e8e8ff; color: #5559c9; }
          100% { background: transparent; color: inherit; }
        }

        @keyframes mb-original-fade {
          from { opacity: 1; }
          to { opacity: 0; }
        }

        @keyframes mb-italic-reveal {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes mb-toolbar-cycle {
          0% {
            opacity: 0;
            transform: translate(-50%, 5px) scale(.96);
          }
          20%, 55% {
            opacity: 1;
            transform: translate(-50%, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -4px) scale(.98);
          }
        }

        @keyframes mb-word-italic {
          from { font-style: normal; }
          to { font-style: italic; }
        }

        .marketing-biz .mb-intro {
          max-width: 430px;
          margin: 0;
          color: #393336;
          font-family: "Portfolio Arial Narrow", "Arial Narrow", Arial, sans-serif;
          font-size: 20px;
          line-height: 1.55;
          letter-spacing: .005em;
          font-weight: 400;
        }

        .marketing-biz .mb-intro-highlight {
          display: inline;
          padding: .025em .2em .075em;
          border-radius: .35em;
          -webkit-box-decoration-break: clone;
          box-decoration-break: clone;
        }

        .marketing-biz .mb-highlight-pink { background: #f6dce9; }
        .marketing-biz .mb-highlight-lavender { background: #e9e3f5; }
        .marketing-biz .mb-highlight-blue { background: #dceaf3; }
        .marketing-biz .mb-highlight-butter { background: #f7edc9; }

        .marketing-biz .mb-campaign {
          margin-top: 20px;
          padding: 34px;
          background: #f8eaf0;
        }

        .marketing-biz .mb-campaign-layout {
          display: grid;
          grid-template-columns: 1fr .82fr;
          gap: 32px;
          align-items: center;
        }

        .marketing-biz .mb-campaign-title {
          margin: 0 0 24px;
          font-family: "Portfolio Cento", "Arial Narrow", sans-serif;
          font-size: clamp(48px, 6.3vw, 78px);
          line-height: .88;
          letter-spacing: -.025em;
          font-weight: 700;
        }

        .marketing-biz .mb-campaign-title span {
          display: block;
        }

        .marketing-biz .mb-campaign-copy {
          max-width: 430px;
          margin: 0;
          color: #393336;
          font-size: 18px;
          line-height: 1.55;
        }

        .marketing-biz .mb-campaign-image {
          display: block;
          width: 100%;
          height: auto;
          max-height: 420px;
          object-fit: contain;
          object-position: center;
        }

        .marketing-biz .mb-section {
          margin-top: 64px;
        }

        .marketing-biz .mb-section-heading {
          margin-bottom: 20px;
        }

        .marketing-biz .mb-section-heading h2 {
          margin: 0;
          font-family: "Portfolio Cento", "Arial Narrow", sans-serif;
          font-size: clamp(30px, 4vw, 46px);
          line-height: .98;
          font-weight: 700;
          letter-spacing: -.02em;
        }

        .marketing-biz .mb-posts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
        }

        .marketing-biz .mb-post {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          min-height: 112px;
          width: 100%;
          padding: 22px 24px;
          border: 0;
          background: #f3f0ef;
          color: #171717;
          text-align: left;
          cursor: pointer;
          transition: background .2s ease, transform .2s ease;
        }

        .marketing-biz .mb-post:nth-child(3n + 2) {
          background: #f8eaf0;
        }

        .marketing-biz .mb-post:nth-child(3n) {
          background: #eeedf5;
        }

        .marketing-biz .mb-post h3 {
          margin: 0;
          font-family: "Portfolio Cento", "Arial Narrow", sans-serif;
          font-size: clamp(20px, 2.3vw, 27px);
          line-height: 1.08;
          letter-spacing: -.015em;
          font-weight: 700;
        }

        .marketing-biz .mb-post-arrow {
          flex: 0 0 auto;
          font-size: 24px;
          transition: transform .2s ease;
        }

        .marketing-biz .mb-post:hover {
          background: #ead8e0;
          transform: translateY(-3px);
        }

        .marketing-biz .mb-post:hover .mb-post-arrow {
          transform: translate(4px, -4px);
        }

        .marketing-biz .mb-post:focus-visible {
          outline: 2px solid #b98da0;
          outline-offset: 3px;
        }

        .marketing-biz .mb-inline-detail {
          margin: 0 0 18px;
          padding: 28px;
          background: #faeef3;
        }

        .marketing-biz .mb-inline-detail h3 {
          margin: 0 0 18px;
          font-family: "Portfolio Cento", "Arial Narrow", sans-serif;
          font-size: clamp(30px, 4vw, 44px);
          line-height: .98;
          letter-spacing: -.02em;
        }

        .marketing-biz .mb-inline-detail p {
          max-width: 760px;
          font-size: 16px;
          line-height: 1.6;
        }

        .marketing-biz .mb-inline-close {
          float: right;
          padding: 7px 12px;
          border: 1px solid #d9c1cb;
          background: transparent;
          color: #171717;
          font: inherit;
          cursor: pointer;
        }

        @media (max-width: 760px) {
          .marketing-biz .mb-inner {
            padding: 22px 24px 32px;
          }

          .marketing-biz .mb-hero {
            grid-template-columns: 1fr;
            gap: 22px;
            padding: 24px 0 40px;
          }

          .marketing-biz .mb-heading {
            font-size: clamp(38px, 9vw, 56px);
          }

          .marketing-biz .mb-campaign-layout {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .marketing-biz .mb-campaign-image {
            max-height: 420px;
          }

          .marketing-biz .mb-posts {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 460px) {
          .marketing-biz .mb-campaign {
            padding: 22px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marketing-biz .mb-impossible::before {
            transform: scaleX(1);
            animation: none;
          }

          .marketing-biz .mb-impossible-word {
            font-style: italic;
            animation: none;
          }

          .marketing-biz .mb-format-toolbar {
            display: none;
            animation: none;
          }

          .marketing-biz .mb-selection-handle,
          .marketing-biz .mb-format-toolbar {
            display: none;
            animation: none;
          }
        }
      `}</style>

      <div className="mb-inner">
        <header className="mb-hero">
          <h1 className="mb-heading">
            MAKE YOUR VALUE{' '}
            <span className="mb-impossible">
              <span className="mb-impossible-word">IMPOSSIBLE</span>
              <span className="mb-selection-handle mb-selection-handle-start" aria-hidden="true" />
              <span className="mb-selection-handle mb-selection-handle-end" aria-hidden="true" />
              <span className="mb-format-toolbar" aria-hidden="true">
                <span className="mb-format-option mb-format-option-bold">B</span>
                <span className="mb-format-option mb-format-option-italic mb-format-option-active">I</span>
              </span>
            </span>{' '}
            TO OVERLOOK.
          </h1>

          <div>
            <p className="mb-intro">
              I help businesses communicate <span className="mb-intro-highlight mb-highlight-pink">what makes them worth choosing</span>.
              Through <span className="mb-intro-highlight mb-highlight-lavender">research-led writing</span>, thoughtful positioning, and a
              strong <span className="mb-intro-highlight mb-highlight-blue">sense of audience</span>, I turn complex ideas and overlooked
              strengths into clear, engaging content that <span className="mb-intro-highlight mb-highlight-butter">builds trust</span> and
              gives people a reason to act.
            </p>
          </div>
        </header>

        <div id="published-articles" className="mb-anchor">
          <PublishedArticles />
        </div>

        <section className="mb-section">
          <div className="mb-section-heading">
            <h2>CAMPAIGNS &amp; CREATIVE STRATEGY</h2>
          </div>

          <div className="mb-campaign">
            <div className="mb-campaign-layout">
              <div>
                <h3 className="mb-campaign-title">
                  DATING <span>YOUR CONTENT.</span>
                </h3>
                <p className="mb-campaign-copy">
                  How buyers fall for a brand: first impressions, lasting trust.
                  An eight-part campaign exploring brand voice, positioning,
                  website copy, and credibility through the language of dating.
                </p>
              </div>

              <img
                className="mb-campaign-image"
                src="/campaign/february-candy-hearts.webp"
                alt="February campaign artwork"
              />
            </div>
          </div>
        </section>

        <section id="campaign-posts" className="mb-section mb-anchor">
          <div className="mb-section-heading">
            <h2>THE CAMPAIGN</h2>
          </div>

          {selected && (
            <div className="mb-inline-detail">
              <button
                className="mb-inline-close"
                onClick={() => setSelectedPost(null)}
              >
                Close ×
              </button>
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
                <h3>{post.title}</h3>
                <span className="mb-post-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
