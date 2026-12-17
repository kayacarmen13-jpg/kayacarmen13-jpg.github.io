
type Kind = 'reading' | 'marketing' | 'editorial' | 'manuscript' | 'about' | 'letter';

export default function DeskIcon({
  kind,
  label,
  hint,
  open,
  onOpen,
}: {
  kind: Kind;
  label: string;
  hint?: string;
  open?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      className="desk-icon"
      data-open={open}
      data-kind={kind}
      onClick={onOpen}
      title={hint}
      aria-label={`Open ${label}`}
    >
      <span className="desk-icon__art" aria-hidden="true">
        <img
          src="/folder.png"
          alt=""
          className="desk-icon__image"
        />
      </span>

      <span
  className="meta desk-icon__label"
  style={{ fontSize: '11px', fontWeight: 700 }}
>
  {label}
</span>
    </button>
  );
}
