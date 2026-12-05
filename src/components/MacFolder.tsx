/**
 * A modern macOS-style folder sitting on the desk.
 * The label is real text (not part of an image), so it can be edited in content.ts.
 */
export default function MacFolder({
  label,
  meta,
  onClick,
}: {
  label: string;
  meta: string;
  onClick: () => void;
}) {
  return (
    <button onClick={onClick} className="mac-folder group" aria-label={`Open ${label}`}>
      <span className="mac-folder__tab" aria-hidden="true" />
      <span className="mac-folder__paper" aria-hidden="true" />
      <span className="mac-folder__body">
        <span className="mac-folder__label">
          <span className="italic-display block text-[20px] leading-none text-ink">{label}</span>
          <span className="meta mt-2 block text-[7px] tracking-[0.16em] text-ink/65">{meta}</span>
        </span>
        <span className="meta mt-3 flex items-center justify-between text-[7px] tracking-[0.14em] text-paper/85">
          <span>click to open</span>
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            ↗
          </span>
        </span>
      </span>
    </button>
  );
}
