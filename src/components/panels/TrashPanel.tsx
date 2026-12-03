import Ornament from '../Ornament';

export default function TrashPanel() {
  return (
    <div className="p-6 md:p-9">
      <p className="meta text-[9px] opacity-65">04 / Lost drafts</p>

      <h2 className="display mt-5 text-[clamp(30px,3.4vw,42px)] leading-[0.99]">
        Everything I
        <br />
        <span className="italic-display">didn’t send.</span>
      </h2>

      <p className="mt-5 max-w-[28em] text-[15.5px] leading-[1.8]">
        The essay about the wrong person. The pitch I rewrote nine times and never opened. The
        sentence I still think about at 2am, which exists nowhere but here.
      </p>

      <ul className="mt-7 space-y-2">
        {[
          ['untitled_07.docx', '2,140 words · abandoned'],
          ['letter_i_never_sent.txt', 'anonymous · undated'],
          ['the_good_sentence.txt', '1 sentence · perfect'],
        ].map(([name, note]) => (
          <li
            key={name}
            className="flex items-baseline justify-between gap-4 border-b border-dashed border-ink/35 pb-2"
          >
            <span className="font-mono text-[12px] opacity-80">{name}</span>
            <span className="meta text-[8px] opacity-55">{note}</span>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center gap-4">
        <Ornament className="h-10 w-10 opacity-25" />
        <p className="meta text-[8px] leading-[2] opacity-55">
          Deleted, but not gone.
          <br />
          That’s the whole problem.
        </p>
      </div>
    </div>
  );
}
