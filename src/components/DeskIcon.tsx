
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
          src="/folder.webp"
          alt=""
          className="desk-icon__image"
        />
        {kind === 'letter' && (
          <span className="contact-folder-pearl">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 20.2 4.1 12.7C-.4 8.4 5.8 1.8 12 7.1c6.2-5.3 12.4 1.3 7.9 5.6L12 20.2Z"
                fill="currentColor"
                stroke="rgba(255,255,255,.95)"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              <path
                d="M7.2 8.2c1.1-1.4 2.8-1.5 4-.5"
                fill="none"
                stroke="white"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        )}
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
