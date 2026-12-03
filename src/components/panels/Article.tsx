import { site, type Issue } from '../../content';
import Ornament from '../Ornament';

export default function Article({ issue, index }: { issue: Issue; index: number }) {
  const [first, second, third, ...rest] = issue.essay;

  return (
    <article>
      {/* Cover band */}
      <header
        className="relative overflow-hidden px-6 pb-8 pt-7 text-paper md:px-9"
        style={{ backgroundColor: issue.plate }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-3 border border-paper/25" />
        <Ornament
          className="pointer-events-none absolute -right-10 -top-12 h-52 w-52 opacity-20"
        />
        <span
          aria-hidden="true"
          className="display pointer-events-none absolute -bottom-6 right-2 hidden select-none text-[130px] leading-none opacity-20 sm:block"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="meta text-[9px] opacity-80">
          {issue.category} · {site.name}
        </p>
        <h1 className="display relative mt-5 max-w-[14em] text-[clamp(30px,3.6vw,46px)] leading-[0.99]">
          {issue.title}
        </h1>
        <p className="italic-display relative mt-3 max-w-[26em] text-[clamp(19px,1.8vw,24px)] leading-[1.2] opacity-90">
          {issue.subtitle}
        </p>
        <div className="meta relative mt-7 flex flex-wrap gap-x-5 gap-y-1 text-[8px] opacity-75">
          <span>Words — {site.name}</span>
          <span>{issue.pages} pages</span>
          <span>Made slowly</span>
        </div>
      </header>

      {/* Body */}
      <div className="px-6 pb-9 pt-7 md:px-10">
        <div className="article-body">
          <p>{first}</p>
          <p>{second}</p>
          <p>{third}</p>
        </div>

        <blockquote className="my-8 border-y border-ink/25 py-6">
          <p className="pull">“{issue.quote}”</p>
          <cite className="meta mt-3 block not-italic text-[8px] opacity-55">
            {issue.category}
          </cite>
        </blockquote>

        <div className="article-body">
          {rest.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-9 flex items-end justify-between border-t border-ink/25 pt-3">
          <span className="meta text-[8px] opacity-55">
            Issue {String(index + 1).padStart(2, '0')} — end
          </span>
          <Ornament className="h-8 w-8 opacity-50" />
          <span className="meta text-[8px] opacity-55">{site.domain}</span>
        </div>
      </div>
    </article>
  );
}
