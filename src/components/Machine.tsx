import Terminal from './Terminal';

/**
 * The machine. Bezel, screen, engraved plate, stem and foot.
 * Sits inside the hero's halo.
 */
export default function Machine({
  texture,
  onContinue,
  screenClassName = 'h-[380px] sm:h-[450px] lg:h-[480px]',
}: {
  texture: boolean;
  onContinue: () => void;
  screenClassName?: string;
}) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="halo hidden sm:block" />

      <div className="relative z-10 mx-auto w-full max-w-[820px]">
        <div className="bezel relative rounded-[30px_30px_22px_22px] border border-[#b9b4a2] p-3 pb-2 sm:p-5 sm:pb-3">
          <span aria-hidden="true" className="screw absolute left-2.5 top-2.5" />
          <span aria-hidden="true" className="screw absolute right-2.5 top-2.5" />
          <span aria-hidden="true" className="screw absolute bottom-2.5 left-2.5" />
          <span aria-hidden="true" className="screw absolute bottom-2.5 right-2.5" />

          <div className="bezel-inner rounded-[42px_42px_34px_34px] p-[6px]">
            <div
              className={`crt overflow-hidden rounded-[36px_36px_28px_28px] border-[3px] border-[#162855] ${screenClassName} ${
                texture ? '' : 'crt--flat'
              }`}
            >
              <Terminal onContinue={onContinue} />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 px-1.5 sm:px-2.5">
            <span className="display shrink-0 text-[18px] text-[#4c5247] sm:text-[21px]">
              Kaya Carmen
            </span>

            <span className="plate meta hidden rounded-[2px] px-2 py-1 text-[7px] tracking-[0.2em] text-[#5c5948] sm:block">
              Model 001 · Made of words
            </span>

            <span className="flex items-center gap-2.5">
              <span className="vents h-2.5 w-8 opacity-70 sm:w-12" />
              <span className="led" />
            </span>
          </div>
        </div>

        {/* Stem + foot */}
        <div
          aria-hidden="true"
          className="mx-auto h-6 w-[34%] bg-[linear-gradient(90deg,#b2b0a1,#dedbce_20%,#dedbce_80%,#b2b0a1)]"
        />
        <div
          aria-hidden="true"
          className="mx-auto h-3.5 w-[50%] rounded-t-[40%] rounded-b-md border border-[#b2b0a1] bg-[#d5d2c3]"
        />
      </div>
    </div>
  );
}
