const publications = [
  {
    name: 'ABC Glofox',
    articles: [
      {
        title: 'Fitness Studio Member Retention',
        subtitle: 'Turns the first 90 days of membership into a practical retention strategy, built around onboarding, habit formation and community.',
        url: 'https://www.glofox.com/blog/fitness-studio-member-retention/',
      },
      {
        title: 'Fitness Class Cancellation Policy',
        subtitle: 'Shows studio owners how fair cancellation rules and automated waitlists can protect revenue without damaging member relationships.',
        url: 'https://www.glofox.com/blog/fitness-class-cancellation-policy/',
      },
      {
        title: 'Martial Arts Studio Software',
        subtitle: 'Explains why martial arts businesses need tools that reflect their distinct class structures, family accounts and student progression.',
        url: 'https://www.glofox.com/blog/martial-arts-studio-software/',
      },
      {
        title: 'Dance Studio Software',
        subtitle: 'Reframes everyday administrative friction as a systems problem, helping studio owners see where better software gives them time back.',
        url: 'https://www.glofox.com/blog/dance-studio-software/',
      },
      {
        title: 'Reducing Churn',
        subtitle: 'Makes member attrition measurable and actionable, connecting retention data with the human reasons customers stop showing up.',
        url: 'https://www.glofox.com/blog/reducing-churn/',
      },
      {
        title: 'How to Market Your Pilates Studio',
        subtitle: 'Turns a crowded marketing landscape into a practical growth playbook, from niche positioning and brand identity to lead generation.',
        url: 'https://www.glofox.com/blog/how-to-market-your-pilates-studio/',
      },
      {
        title: 'Mindbody Alternative',
        subtitle: 'Helps boutique studio owners evaluate software against their actual needs, making the case for a better fit rather than more features.',
        url: 'https://www.glofox.com/blog/mindbody-alternative/',
      },
      {
        title: 'Fitness Class Waitlist Software',
        subtitle: 'Connects last-minute cancellations to lost revenue and member engagement, showing how automated waitlists can recover empty class spots.',
        url: 'https://www.glofox.com/blog/fitness-class-waitlist-software/',
      },
      {
        title: 'AI Churn Prediction',
        subtitle: 'Makes predictive technology accessible to gym owners, showing how behavioural signals can flag at-risk members before they cancel.',
        url: 'https://www.glofox.com/blog/ai-churn-prediction/',
      },
    ],
  },
  {
    name: 'ABC Fitness',
    articles: [
      {
        title: 'ACH vs. Credit Card Payments',
        subtitle: 'Translates payment-processing differences into a business decision, showing how recurring transaction costs affect long-term margins.',
        url: 'https://abcfitness.com/abc-articles/ach-vs-credit-card-payments/',
      },
      {
        title: 'AI Payment Recovery',
        subtitle: 'Demystifies intelligent billing and explains how smarter retry timing can recover failed payments while reducing friction for members and staff.',
        url: 'https://abcfitness.com/abc-articles/ai-payment-recovery/',
      },
      {
        title: 'SMS Payment Collection',
        subtitle: 'Positions text messaging as a more convenient payment-recovery experience, pairing timely reminders with direct, actionable payment links.',
        url: 'https://abcfitness.com/abc-articles/sms-payment-collection/',
      },
      {
        title: 'Payment Failure Rate',
        subtitle: 'Turns an overlooked billing metric into a useful revenue indicator, helping operators identify recoverable payments before they become lost members.',
        url: 'https://abcfitness.com/abc-articles/payment-failure-rate/',
      },
    ],
  },
  {
    name: 'OnRamp',
    articles: [
      {
        title: 'Why Tailored Products Are the Future of F&I',
        subtitle: 'Moves the conversation beyond product volume to tailored execution, positioning dealer-specific programs and claims support as meaningful differentiators.',
        url: 'https://driveonramp.com/why-tailored-products-are-the-future-of-fi/',
      },
      {
        title: 'How Included Roadside Assistance Improves Customer Retention',
        subtitle: 'Reframes an often-overlooked F&I benefit as a post-sale relationship opportunity, connecting roadside support with dealership loyalty and service visits.',
        url: 'https://driveonramp.com/how-included-roadside-assistance-improves-customer-retention/',
      },
    ],
  },
];

export default function PublishedArticles() {
  return (
    <section className="published-work">
      <style>{`
        .published-work,
        .published-work * {
          box-sizing: border-box;
        }

        .published-work {
          margin: 12px 0 72px;
          color: #171717;
        }

        .published-work .pa-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 12px 0 18px;
          margin-bottom: 42px;
          overflow: visible;
        }

        @keyframes pa-pearl-shimmer {
          0%, 72%, 100% {
            background-position: 0% 50%;
          }
          88% {
            background-position: 100% 50%;
          }
        }

        .published-work .pa-heading h2 {
          margin: 0;
          font-family: 'Aston Script', cursive;
          font-size: clamp(42px, 4.8vw, 56px);
          line-height: 1.55;
          padding: .08em 0 .12em;
          overflow: visible;
          letter-spacing: -0.035em;
          font-weight: normal;
          color: #e5a2bf;
          background-image: linear-gradient(
            110deg,
            #d98eaf 0%,
            #e8b4ca 20%,
            #f4d9e5 32%,
            #e4a9c2 44%,
            #f2d2df 54%,
            #d98eaf 68%,
            #e9b7cc 82%,
            #d98eaf 100%
          );
          background-size: 240% 100%;
          background-position: 0% 50%;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter:
            drop-shadow(0 -1px 1px rgba(255, 255, 255, .65))
            drop-shadow(0 1px 0 rgba(174, 91, 128, .35))
            drop-shadow(0 3px 5px rgba(190, 117, 151, .2));
          animation: pa-pearl-shimmer 12s ease-in-out infinite;
          transition: filter 500ms ease;
        }

        .published-work .pa-heading h2:hover {
          filter:
            drop-shadow(0 -1px 2px rgba(255, 255, 255, .8))
            drop-shadow(0 1px 0 rgba(174, 91, 128, .4))
            drop-shadow(0 4px 7px rgba(190, 117, 151, .25));
        }

        @media (prefers-reduced-motion: reduce) {
          .published-work .pa-heading h2 {
            animation: none;
          }
        }

        .published-work .pa-heading img {
          width: 46px;
          height: 46px;
          object-fit: contain;
          image-rendering: pixelated;
          flex: 0 0 auto;
        }

        .published-work .pa-publication {
          margin: 0 0 62px;
        }

        .published-work .pa-publication-head {
          margin-bottom: 19px;
        }

        .published-work .pa-publication-name {
          margin: 0;
          font-size: clamp(34px, 4.4vw, 52px);
          line-height: .95;
          font-weight: 750;
          letter-spacing: -.075em;
        }

        .published-work .pa-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }

        .published-work .pa-article {
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 18px;
          min-height: 190px;
          padding: 23px 24px;
          background: #f3f0ef;
          color: #171717;
          text-decoration: none;
          transition: transform .2s ease;
          isolation: isolate;
        }

        /* A fleeting opal reflection, invisible at rest. */
        .published-work .pa-article::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          border: 1px solid rgba(255,255,255,.78);
          background:
            radial-gradient(
              ellipse at 18% 12%,
              rgba(255,255,255,.48) 0%,
              transparent 48%
            ),
            linear-gradient(
              125deg,
              rgba(255,255,255,.12) 0%,
              rgba(255,226,241,.32) 38%,
              rgba(222,197,237,.30) 70%,
              rgba(255,255,255,.20) 100%
            );
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.7),
            inset 0 -1px 0 rgba(190,169,205,.16);
          transition: opacity .32s ease;
        }

        .published-work .pa-article > * {
          position: relative;
          z-index: 1;
        }

        .published-work .pa-article:nth-child(3n + 2) {
          background: #f8eaf0;
        }

        .published-work .pa-article:nth-child(3n) {
          background: #eeedf5;
        }

        .published-work .pa-article:first-child {
          grid-column: 1 / -1;
          min-height: 270px;
          padding: 30px 32px;
          background: #f8eaf0;
        }

        .published-work .pa-copy {
          max-width: 680px;
        }

        .published-work .pa-article h3 {
          max-width: 610px;
          margin: 0;
          font-size: clamp(22px, 2.5vw, 30px);
          line-height: 1.02;
          font-weight: 700;
          letter-spacing: -.065em;
        }

        .published-work .pa-article:first-child h3 {
          max-width: 780px;
          font-size: clamp(36px, 5vw, 60px);
          line-height: .94;
          letter-spacing: -.08em;
        }

        .published-work .pa-subtitle {
          max-width: 620px;
          margin: 13px 0 0;
          font-size: clamp(15px, 1.25vw, 17px);
          line-height: 1.42;
          font-weight: 400;
          letter-spacing: -.015em;
          color: #51464c;
        }

        .published-work .pa-article:first-child .pa-subtitle {
          max-width: 700px;
          margin-top: 17px;
          font-size: clamp(16px, 1.5vw, 19px);
          line-height: 1.45;
        }

        .published-work .pa-arrow {
          flex: 0 0 auto;
          font-size: 27px;
          line-height: 1;
          transition: transform .2s ease;
        }

        .published-work .pa-article:hover {
          transform: translateY(-3px);
        }

        .published-work .pa-article:hover::before {
          opacity: 1;
        }

        .published-work .pa-article:hover .pa-arrow {
          transform: translate(4px, -4px);
        }

        .published-work .pa-article:focus-visible {
          outline: 2px solid #a15f7c;
          outline-offset: 4px;
        }

        .published-work .pa-credit {
          margin: 12px 0 0;
          padding-top: 18px;
          border-top: 1px solid #e4dcdf;
          color: #51494d;
          font-size: 13px;
          line-height: 1.5;
        }

        @media (max-width: 600px) {
          .published-work .pa-heading {
            margin-bottom: 28px;
          }

          .published-work .pa-heading img {
            width: 34px;
            height: 34px;
          }

          .published-work .pa-grid {
            grid-template-columns: 1fr;
            gap: 9px;
          }

          .published-work .pa-article:first-child {
            grid-column: auto;
            min-height: 220px;
            padding: 23px;
          }

          .published-work .pa-article {
            min-height: 160px;
            padding: 19px;
          }

          .published-work .pa-article h3 {
            font-size: 24px;
          }

          .published-work .pa-article:first-child h3 {
            font-size: 39px;
          }

          .published-work .pa-subtitle {
            font-size: 15px;
          }

          .published-work .pa-publication {
            margin-bottom: 44px;
          }
        }
      `}</style>

      <div className="pa-heading">
        <h2>Published Articles</h2>
        <img src="/favicon.png" alt="" />
      </div>

      {publications.map((publication) => (
        <section className="pa-publication" key={publication.name}>
          <div className="pa-publication-head">
            <h3 className="pa-publication-name">{publication.name}</h3>
          </div>

          <div className="pa-grid">
            {publication.articles.map((article) => (
              <a
                className="pa-article"
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                key={article.url}
              >
                <div className="pa-copy">
                  <h3>{article.title}</h3>
                  <p className="pa-subtitle">{article.subtitle}</p>
                </div>
                <span className="pa-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      ))}

      <p className="pa-credit">
        Articles written by Kaya Carmen for Wordplay Creative. Some client publications display an agency byline.
      </p>
    </section>
  );
}
