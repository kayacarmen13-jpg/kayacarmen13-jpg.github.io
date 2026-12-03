type Kind = 'reading' | 'about' | 'letter' | 'trash';

const shapes: Record<Kind, React.ReactNode> = {
  reading: (
    <>
      <path d="M3 9.5 15 4l12 5.5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" fill="#f8dee8" />
      <path d="M3 10h24" />
    </>
  ),
  about: (
    <>
      <path d="M7 3h12l5 5v17H7Z" fill="#f8dee8" />
      <path d="M19 3v5h5" />
      <path d="M11 13h8M11 17h8M11 21h5" />
    </>
  ),
  letter: (
    <>
      <rect x="3" y="7" width="24" height="17" fill="#f8dee8" />
      <path d="m3 8 12 8 12-8" />
    </>
  ),
  trash: (
    <>
      <path d="M6 9h18l-1.6 16H7.6Z" fill="#f8dee8" />
      <path d="M4 6h22M12 6V3h6v3" />
      <path d="M11 13v8M17 13v8" />
    </>
  ),
};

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
    <button className="desk-icon" data-open={open} onClick={onOpen} title={hint}>
      <svg
        viewBox="0 0 30 30"
        width="38"
        height="38"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {shapes[kind]}
      </svg>
      <span className="meta text-center text-[8px] leading-[1.6] tracking-[0.1em]">{label}</span>
    </button>
  );
}
