
import { site } from '../../content';

export default function LetterPanel() {
  return (
    <div className="min-h-full bg-white p-6 text-black [font-family:'Helvetica_Neue',Helvetica,Arial,sans-serif] sm:p-8">

      

      <main className="py-8 sm:py-10">
        <h2 className="max-w-[700px] text-[clamp(34px,4.5vw,54px)] font-bold leading-[1.02] tracking-[-0.055em]">
          Have a project with a pulse?
        </h2>

        <div className="mt-6 max-w-[620px] space-y-4 text-[14px] leading-[1.7] sm:text-[15px]">
          <p>
            A commission, a collaboration, a strange little idea. Tell me
            what you're making, what it should feel like, and what it needs
            to say.
          </p>

          <p>
            I'm interested in projects with a voice, style, and substance.
            Reach out, I don't bite. At least not much.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${site.contact}`}
            className="inline-block border border-black px-4 py-2.5 text-[11px] font-bold transition-colors hover:bg-black hover:text-white"
          >
            {site.contact} ↗
          </a>

          <a
            href="https://www.linkedin.com/in/kaya-carmen-7105943a6/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] underline underline-offset-4 transition-opacity hover:opacity-50"
          >
            linkedin ↗
          </a>
        </div>
      </main>

      <footer className="border-t border-black/20 pt-3">
        <p className="text-[9px] uppercase tracking-[0.13em] text-black/40">
          MONTRÉAL · OPEN FOR COMMISSIONS
        </p>
      </footer>

    </div>
  );
}
