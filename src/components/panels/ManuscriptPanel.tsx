
const pages = [
  [
    'Candied carcinogens christen the sun-soaked fields. Once lush, ripe with June’s harvest, now tainted by the ritualistic invocation of Americana. A haze of cherry-flavored jumbo drinks and crimson-stained teeth. Alpine is saccharine and rotten like a putrid, damselfly-ridden peach.',

    'The sky is bruised, unsettling and pretty, a suburban wife caught without dinner ready. Fallen candy apples absorb ants, coating colonies in syrupy scarlet. American flags wave without a trace of guilt or irony. It’s heaven or hell, depending on who is asked.',

    'I twirl batch after batch of cotton candy, indistinguishable from insulation stuffed between plywood beams of unfinished walls. Fluffed-up bags hang above me, marked with dainty red calligraphy, ‘Strawberry Heaven’ and ‘Blue Paradise’. Neither denomination brings sanctuary.',

    'Luckily, the taste is of no real importance. Color takes precedence over flavor. They buy the sugar-spun wisps to feel they’ve committed the quintessential act required in order to reap the value of their day-fare wristband.',

    'Though there is the added satisfaction of texture, of canine teeth sunk into a substance so delicate it has no choice but to cave to the jagged edges of the sharpened enamel encasing it.',

    'Save for a few agoraphobes, nearly the entire population of Alpine swarms the blistering meadows. It’s a reunion of faded faces, once present enough to be considered recurrent, now only thought of once a year, or upon incidentally meeting their gaze through slits in slanted, yellowed blinds.',
  ],
  [
    'Only the bedridden pass up tickets to Alpine’s pride and joy, the Snowqueen of Texas Fair. It’s the one time of year volunteers plump up the dying wheat fields with much-needed moisture and retrieve plastic pudding cups littered on the roadside.',

    'I can’t shake the feeling that I belong here — with blue ICEE-dyed tongues mashing aggressively under the Ferris wheel and bubblegum stuck to every surface in sight. With candy colored vomit from children who consumed too much before a coaster ride. Vomit colored vomit from adolescents who did the same with spirits.',

    'I belong with soft serve smashed on hard pavement.',

    '“Dasha? Is that you?” Connie Parker smiles, her teeth like mini marshmallows, perfectly white but ever so slightly too round.',

    'Her undeniably southern voice cuts through the mumbles of consumerist children. Her cadence brings to mind sixties folk singers. I’d believe the dulcet tone was an indication of kindness if it weren’t for the fact that I know her personally.',

    'The truth is, she would still be pretty if it weren’t for her abhorrent personality, loathsome enough to cancel out the baby blue eye-shadow and perfectly maintained eyebrows — thin, arched, seemingly sweet.',

    'Before becoming so involved in the church, she was a beauty queen, runner-up in the ‘Snowqueen of Texas’ pageant — a fact which you only ever learn from her husband. Coming so close and falling short is what made her dedicate every Saturday and Sunday to worshipping: a distraction, a salvation, a way to believe God was the reason for everything, even her failure to win, which had nothing to do with her appearance; it had only been a lesson. Part of a bigger plan.',
  ],
  [
    'Connie clears her throat, demanding eye contact.',

    '“Gosh, hardly recognized you, thought you were a… well, a nightwalker!” She laughs softly, turning to her twelve-year-old son, as if begging for a laugh. She pats the child’s shoulder. “You run off and play now.”',

    'I force a friendly smile. I’m amused by her ability to be rude and play it off as familiarity. “Hi, Constance,” I say mechanically.',

    'She laughs. “Listen to you! Always with the ‘Hi, Constance’, as if we aren’t practically family! Connie’ll do!” She pushes her perfectly curled hair out of her face, each strand riddled with enough hairspray to make a weeping willow curl upright. “Dasha, don’t take this the wrong way or nothin’, but, honestly, what made you think today was the day to wear lingerie out in the open?”',

    'I smile sweetly. “They call ’em skirts, you know.”',

    '“Oh, do they? I wasn’t aware.” She coughs a smoker’s cough. I catch a glimpse of my future, one I’ve somehow believed will never reach me.',

    'Connie wipes her mouth with a silky handkerchief, depositing streaks of saliva and matte magenta lipstick against the gaudy floral pattern.',

    '“Pardon me.” She smiles, having overcome the fit. “Listen, Dasha, I know your family ain’t from here, but you are. You should know that state fairs don’t negate social niceties. However exciting the occasion may be.” She nods, agreeing with herself.',

    'We listen to the cicadas wailing in the sordid heat, the shrill and disturbing chorus that eats up any gap left unfilled. I prefer the discordant swell to the conversation at hand.',
  ],
];

export default function ManuscriptPanel() {
  return (
    <div className="min-h-full bg-[#e9e9e9] text-[#252525]">
      {/* Document toolbar */}
      <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-black/10 bg-[#f7f7f5] px-4 py-3 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold tracking-tight">W</span>
          <div>
            <p className="text-[11px] font-semibold">manuscript.docx</p>
            <p className="text-[9px] text-black/45">Saved to this computer</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-[10px] text-black/55">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Format</span>
          <span>Tools</span>
        </div>
      </div>

      {/* Formatting strip */}
      <div className="flex items-center gap-3 border-b border-black/10 bg-[#f7f7f5] px-4 py-2 text-[10px] text-black/60">
        <span className="rounded border border-black/10 bg-white px-2 py-1">
          Normal
        </span>
        <span className="rounded border border-black/10 bg-white px-2 py-1">
          Georgia
        </span>
        <span className="rounded border border-black/10 bg-white px-2 py-1">
          11 pt
        </span>
        <span className="mx-1 h-4 w-px bg-black/15" />
        <span className="font-bold">B</span>
        <span className="italic">I</span>
        <span className="underline">U</span>
        <span className="mx-1 h-4 w-px bg-black/15" />
        <span>≡</span>
        <span>☰</span>
      </div>

      {/* Manuscript workspace */}
      <div className="flex flex-col items-center gap-7 px-3 py-8 sm:px-8 sm:py-10">
        {pages.map((paragraphs, index) => (
          <article
            key={index}
            className="relative min-h-[850px] w-full max-w-[660px] bg-white px-8 pb-16 pt-14 shadow-[0_2px_12px_rgba(0,0,0,0.09)] sm:px-[88px] sm:pb-20 sm:pt-[76px]"
          >
            {index === 0 && (
              <header className="mb-12 text-center">
                <p className="mb-5 text-[9px] uppercase tracking-[0.2em] text-black/45">
                  Unpublished manuscript · Excerpt
                </p>
                <h1
                  className="text-[27px] font-normal tracking-[-0.03em] sm:text-[32px]"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Alpine, Texas
                </h1>
                <p
                  className="mt-3 text-[15px] text-black/70"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Альпайн, Техас
                </p>
              </header>
            )}

            <div
              className="space-y-[1.15em] text-[13px] leading-[1.85] sm:text-[14px] sm:leading-[1.9]"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              {paragraphs.map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{paragraph}</p>
              ))}
            </div>

            <div className="absolute bottom-7 left-0 right-0 text-center text-[10px] text-black/40">
              {index + 1}
            </div>
          </article>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-black/10 bg-[#f7f7f5] px-4 py-2 text-[9px] text-black/45">
        <span>Excerpt · Alpine, Texas</span>
        <span>3 pages</span>
      </div>
    </div>
  );
}
