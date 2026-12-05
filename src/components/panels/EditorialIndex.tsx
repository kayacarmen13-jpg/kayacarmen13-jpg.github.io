import { issues } from '../../content';

/**
 * The editorial articles page — the exact Figma frame (design/Frame 1.svg),
 * rendered as-is so the type, links and styling match the design pixel for
 * pixel. Transparent hotspots sit over the article tiles and open windows.
 *
 * Geometry is a percentage of the 1400×1800 artboard, so the hotspots track
 * the artwork at any size.
 */

type Hotspot = { left: number; top: number; w: number; h: number; article: number };

const HOTSPOTS: Hotspot[] = [
  { left: 4, top: 3, w: 33, h: 6, article: 0 },
  { left: 58, top: 10.3, w: 38, h: 6, article: 1 },
  { left: 4, top: 37, w: 43, h: 6, article: 2 },
  { left: 52, top: 53, w: 42, h: 6, article: 3 },
  { left: 5, top: 64, w: 40, h: 6, article: 4 },
];

export default function EditorialIndex({
  onOpenArticle,
}: {
  onOpenArticle: (index: number) => void;
}) {
  return (
    <div className="relative w-full" style={{ aspectRatio: '1400 / 1800' }}>
      <img
        src="/editorial/frame.svg"
        alt="Editorial articles index"
        draggable={false}
        className="absolute inset-0 h-full w-full select-none"
      />

      {HOTSPOTS.map((spot) => {
        const issue = issues[spot.article];
        return (
          <button
            key={spot.article}
            onClick={() => onOpenArticle(spot.article)}
            aria-label={`Open article: ${issue.title}`}
            className="absolute cursor-pointer border border-transparent bg-transparent transition-all duration-200 hover:border-[#e8c9dc]/70 hover:bg-[#faeef7]/20 focus-visible:border-[#e8c9dc] focus-visible:bg-[#faeef7]/30 focus-visible:outline-none"
            style={{
              left: `${spot.left}%`,
              top: `${spot.top}%`,
              width: `${spot.w}%`,
              height: `${spot.h}%`,
            }}
          />
        );
      })}
    </div>
  );
}