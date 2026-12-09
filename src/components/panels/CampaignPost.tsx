import { campaignPosts } from './campaignPosts';

export default function CampaignPost({ index }: { index: number }) {
  const post = campaignPosts[index];

  if (!post) return null;

  return (
    <article className="campaign-post">
      <style>{`
        .campaign-post {
          min-height: 100%;
          padding: 34px 40px 42px;
          background: #fff;
          color: #171717;
          font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        }
        .campaign-post * { box-sizing: border-box; }
        .campaign-post .cp-label,
        .campaign-post .cp-date,
        .campaign-post .cp-type {
          color: #927d85;
          font: 9px/1.7 "Courier New", monospace;
          letter-spacing: .11em;
          text-transform: uppercase;
        }
        .campaign-post .cp-date {
          margin: 42px 0 13px;
        }
        .campaign-post h1 {
          max-width: 580px;
          margin: 0;
          font-size: clamp(40px, 6vw, 64px);
          line-height: .94;
          letter-spacing: -.075em;
          font-weight: 750;
        }
        .campaign-post .cp-type {
          margin-top: 17px;
        }
        .campaign-post .cp-rule {
          height: 1px;
          margin: 28px 0;
          background: #e8dfe3;
        }
        .campaign-post .cp-body {
          max-width: 620px;
        }
        .campaign-post .cp-body p {
          margin: 0 0 17px;
          font-size: 15px;
          line-height: 1.65;
          letter-spacing: -.015em;
          color: #302b2e;
        }
        .campaign-post .cp-footer {
          margin-top: 42px;
          padding-top: 13px;
          border-top: 1px solid #e8dfe3;
          color: #927d85;
          font: 9px/1.7 "Courier New", monospace;
          letter-spacing: .1em;
          text-transform: uppercase;
        }
        @media (max-width: 600px) {
          .campaign-post { padding: 26px 24px 34px; }
          .campaign-post .cp-date { margin-top: 30px; }
          .campaign-post .cp-body p { font-size: 14px; }
        }
      `}</style>

      <p className="cp-label">WORDPLAY CREATIVE / DATING YOUR CONTENT</p>
      <p className="cp-date">{post.date} · POST {post.number}</p>
      <h1>{post.title}</h1>
      <p className="cp-type">{post.type}</p>

      <div className="cp-rule" />

      <div className="cp-body">
        {post.body.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <footer className="cp-footer">
        FEBRUARY 2027 · LINKEDIN CAMPAIGN · CONCEPT &amp; COPY
      </footer>
    </article>
  );
}
