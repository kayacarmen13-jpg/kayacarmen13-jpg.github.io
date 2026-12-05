import { useId } from 'react';

/**
 * "An apple, in words" — a concrete poem. The lines are clipped by an apple
 * silhouette, with a bite taken out of the top right. Pretty, a little morbid.
 */
const LINES = [
  { y: 106, size: 13, text: 'angelic, angelic' },
  { y: 126, size: 16, text: 'soft teeth, soft teeth' },
  { y: 147, size: 13, text: 'honeyed & grotesque' },
  { y: 168, size: 17, text: 'pretty, pretty, morbid' },
  { y: 189, size: 13, text: 'glisten, ache, glisten' },
  { y: 210, size: 15, text: 'blessed little feral thing' },
  { y: 229, size: 13, text: 'sweet & strange' },
];

export default function ApplePoem({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const shapeId = `apple-shape-${uid}`;
  const maskId = `apple-mask-${uid}`;

  return (
    <svg
      viewBox="0 0 240 270"
      className={className}
      role="img"
      aria-labelledby={`apple-poem-title-${uid}`}
    >
      <title id={`apple-poem-title-${uid}`}>
        An apple made of words: angelic, soft, honeyed, grotesque, pretty, morbid, blessed little
        feral thing, sweet and strange.
      </title>

      <defs>
        <path
          id={shapeId}
          d="M120 82C112 62 90 52 70 57C43 64 27 96 32 138C37 181 61 223 93 239C104 244 114 240 120 232C126 240 136 244 147 239C179 223 203 181 208 138C213 96 197 64 170 57C150 52 128 62 120 82Z"
        />
        <mask id={maskId}>
          <rect width="240" height="270" fill="black" />
          <use href={`#${shapeId}`} fill="white" />
          <circle cx="198" cy="96" r="25" fill="black" />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`} fill="currentColor">
        {LINES.map((line) => (
          <text
            key={line.text}
            x="120"
            y={line.y}
            textAnchor="middle"
            fontFamily="var(--font-serif)"
            fontStyle="italic"
            fontSize={line.size}
            letterSpacing="0.02em"
          >
            {line.text}
          </text>
        ))}
      </g>

      <use
        href={`#${shapeId}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.45"
      />

      {/* Stem and leaf */}
      <path
        d="M121 78C120 60 125 46 135 35"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M133 52C145 31 164 25 178 31C170 49 150 58 133 52Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.75"
      />
      <path d="M139 49C150 42 160 38 170 34" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.5" />
    </svg>
  );
}
