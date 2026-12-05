
import { site, type Issue } from '../../content';

export default function Article({
  issue,
}: {
  issue: Issue;
  index: number;
}) {
  const body = issue.essay.slice(2);

  // Find all section headings and give each one a matching anchor.
  const sections = body
    .filter((paragraph) => paragraph.trim().startsWith('## '))
    .map((paragraph, i) => ({
      title: paragraph.trim().replace(/^##\s+/, ''),
      id: `article-section-${i}`,
    }));

  let sectionIndex = 0;

  return (
    <article className="article-page">
      <header className="article-publication">
        <div className="article-publication__masthead">
          <img src="/masthead.png" alt={site.name} />
        </div>
      </header>

      <header className="article-heading">
        <h1 className="article-headline">{issue.title}</h1>
        <p className="article-deck">{issue.subtitle}</p>

        <div className="article-byline">
          <span>BY {site.name}</span>
        </div>
      </header>

      {/* Automatically generated table of contents */}
      {sections.length > 0 && (
        <nav className="article-contents" aria-label="Table of contents">
          <p className="article-contents__label">IN THIS ESSAY</p>

          <div className="article-contents__links">
            {sections.map((section, i) => (
              <a key={section.id} href={`#${section.id}`}>
                <span className="article-contents__number">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>{section.title}</span>
                <span className="article-contents__arrow">↗</span>
              </a>
            ))}
          </div>
        </nav>
      )}

      <div className="article-reading">
        <div className="article-body">
          {body.map((paragraph, i) => {
            const trimmed = paragraph.trim();

            if (trimmed.startsWith('## ')) {
              const section = sections[sectionIndex++];

              return (
                <h2
                  className="article-section-heading"
                  id={section.id}
                  key={i}
                >
                  {section.title}
                </h2>
              );
            }

            return <p key={i}>{paragraph}</p>;
          })}
        </div>

        <blockquote className="article-pullquote">
          <p>“{issue.quote}”</p>
          <cite>{issue.category}</cite>
        </blockquote>
      </div>

      <footer className="article-footer">
        <span>— END —</span>
        <span>{site.name}</span>
      </footer>
    </article>
  );
}
