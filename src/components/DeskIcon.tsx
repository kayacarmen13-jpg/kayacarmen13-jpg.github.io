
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
      onClick={onOpen}
      title={hint}
      aria-label={`Open ${label}`}
    >
      <img
        src="/folder.png"
        alt=""
        aria-hidden="true"
        className="desk-icon__image"
      />

      <span
  className="meta desk-icon__label"
  style={{ fontSize: '10px' }}
>
  {label}
</span>
    </button>
  );
}
