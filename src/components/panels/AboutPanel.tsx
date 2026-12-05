
import { useState } from 'react';
import { site } from '../../content';


const collection = [
  {
    id: 'twin-peaks',
    number: '01',
    title: 'Twin Peaks',
    creator: 'David Lynch & Mark Frost',
    category: 'FILM / TELEVISION',
    format: 'VHS',
    image: '/about/twin%20peaks.png',
    note: 'My favorite piece of art in existence. I love everything about it.',
    object: 'VHS CASSETTE',
  },
  {
    id: 'brothers',
    number: '02',
    title: 'The Brothers Karamazov',
    creator: 'Fyodor Dostoevsky',
    category: 'LITERATURE',
    format: 'BOOK',
    image: '/about/brothersk.png',
    note: `My favorite book of all time. Of course, I love Ivan and Alyosha, but as a passionate person who wants to chew life and spit it out only once I’ve fully tasted it, Dmitri is my favorite character in all of literature. I love Grusha with all my heart, too, and her desire for them to become good people—simple people. Every time I reflect on The Brothers Karamazov, something different stands out to me in that moment. It’s a perfect work to me. It has meant so much to me. I can (and will) reread it forever.`,
    object: 'BOOK JACKET',
  },
  {
    id: 'toxicity',
    number: '03',
    title: 'Toxicity',
    creator: 'System of a Down',
    category: 'MUSIC',
    format: 'VINYL',
    image: '/about/toxicity.png',
    note: 'I never get tired of Serj Tankian. I’ll never forget listening to this album (near-constantly) on a trip to Prague and Bratislava.',
    object: 'RECORD SLEEVE',
  },
];

export default function AboutPanel() {
  const [selected, setSelected] = useState<string | null>(null);

  const activeItem = collection.find((item) => item.id === selected);

  return (
    <div className="min-h-full bg-white text-black [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif]">

      {/* Masthead */}
      <header className="flex items-center justify-between border-b border-black/20 px-6 py-4 sm:px-9">
        <p className="text-[9px] font-bold uppercase tracking-[0.16em]">
          ABOUT / PERSONAL FILE
        </p>
        <p className="text-[9px] uppercase tracking-[0.12em]">
          MONTRÉAL · 2026
        </p>
      </header>

      {/* Portrait and philosophy */}
      <section className="grid gap-7 px-6 py-8 sm:grid-cols-[1.05fr_0.95fr] sm:gap-10 sm:px-9 sm:py-10">
        <figure className="m-0">
          <img
            src="/about/portraiteditorial.png"
            alt="Portrait"
            className="aspect-[4/5] w-full object-cover object-center"
          />
          <figcaption className="mt-2 flex justify-between text-[8px] uppercase tracking-[0.12em] text-black/50">
            <span>KAYACARMEN.PNG</span>
            <span>MONTRÉAL</span>
          </figcaption>
        </figure>

        <div className="flex items-start">
          <p className="max-w-xl text-[clamp(25px,3.5vw,42px)] leading-[1.13] tracking-[-0.04em]">
            I don't believe in separating style from substance. Nothing meaningful is without beauty.
          </p>
        </div>
      </section>

      
      {/* Full-width introduction */}
      <section className="px-6 pb-9 sm:px-9 sm:pb-12">
        <div className="max-w-[850px] space-y-5 border-t border-black/20 pt-7 text-[15px] leading-[1.8] sm:text-[16px]">
          <p>
            I’m {site.name}, a writer drawn to the beautiful and the grotesque.
            I’m interested in work with a distinct aesthetic, a singular voice,
            and a live pulse. <em>Let me feel your wrist.</em>
          </p>

          <p>
            I write blogs, essays, culture pieces, editorial, and web copy.
            I have agency experience writing long-form B2B blogs and marketing
            content.
          </p>

          <p>
            I’m fascinated by the dual nature of things. Life is more
            interesting in contradiction: tenderness meets machinery.
            Divinity turns digital. Candy rots your teeth.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-black/20 pt-5 text-[11px] uppercase tracking-[0.08em]">
          <span className="font-bold">Kaya Carmen</span>
          <span>Open For Commissions</span>
          <a
            href="mailto:kayacarmen13@gmail.com"
            className="transition-opacity hover:opacity-50"
          >
            Contact kayacarmen13@gmail.com
          </a>
        </div>
      </section>


      

      {/* Private collection */}
      <section className="border-t border-black/20 px-6 py-8 sm:px-9 sm:py-10">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.15em]">
              02 / THE PRIVATE COLLECTION
            </p>
            <p className="mt-2 text-[11px] text-black/50">
              Things that have stayed with me.
            </p>
          </div>
          <span className="text-right text-[8px] uppercase tracking-[0.12em] text-black/40">
            SELECTED OBJECTS
            <br />
            NO. 001–003
          </span>
        </div>

        {/* The shelf */}
        <div className="grid grid-cols-3 items-end gap-3 sm:gap-7">
          {collection.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setSelected(selected === item.id ? null : item.id)
              }
              aria-expanded={selected === item.id}
              className="group min-w-0 cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-black focus-visible:outline-offset-4"
            >
              <div className="relative mb-3 flex items-end justify-center">
  <img
    src={item.image}
    alt={`${item.title} ${item.format}`}
    className={`w-full object-contain object-bottom transition duration-300 group-hover:-translate-y-1 ${
      item.id === 'brothers'
        ? 'aspect-[3/4] scale-100'
        : 'aspect-[3/4] scale-[1.30]'
    }`}
  />
</div>

              <div className="border-t border-black/70 pt-2">
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[8px] text-black/40">
                    {item.number}
                  </span>
                  <span className="text-[7px] uppercase tracking-[0.1em] text-black/40">
                    {item.format}
                  </span>
                </div>

                <p className="mt-2 text-[10px] font-bold leading-tight sm:text-[12px]">
                  {item.title}
                </p>
                <p className="mt-1 text-[8px] leading-snug text-black/50">
                  {item.category}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Physical shelf edge */}
        <div className="mt-4 h-[5px] border-t border-black/80 bg-[#e9e7e3]" />

        <p className="mt-3 text-[8px] uppercase tracking-[0.12em] text-black/40">
          SELECT AN OBJECT TO OPEN ITS FILE
        </p>

        {/* Selected object detail */}
        {activeItem && (
          <div className="mt-7 border border-black/20 bg-[#faf9f7] p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-black/45">
                  OBJECT {activeItem.number} / {activeItem.object}
                </p>
                <h3 className="mt-3 text-[clamp(22px,3vw,32px)] font-bold leading-tight tracking-[-0.04em]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-[11px] text-black/55">
                  {activeItem.creator}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close object details"
                className="text-[9px] uppercase tracking-[0.12em] underline underline-offset-4"
              >
                CLOSE ×
              </button>
            </div>

            <div className="mt-5 border-t border-black/15 pt-4">
              <p className="text-[8px] font-bold uppercase tracking-[0.13em] text-black/45">
                MARGINALIA
              </p>
              <p className="mt-2 max-w-lg text-[13px] leading-[1.7]">
                {activeItem.note}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-black/20 px-6 py-5 sm:px-9">
        <div className="flex flex-wrap items-center justify-between gap-3 text-[8px] uppercase tracking-[0.13em] text-black/45">
          <span>END OF PERSONAL FILE</span>
          <span>{site.name} © 2026</span>
        </div>
      </footer>
    </div>
  );
}
