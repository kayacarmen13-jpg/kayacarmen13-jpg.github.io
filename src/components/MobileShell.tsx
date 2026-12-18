
import { useState } from 'react';
import { deskItems, issues, site } from '../content';
import DeskIcon from './DeskIcon';
import Machine from './Machine';
import Masthead from './Masthead';
import Window from './Window';
import CopyDesk from './panels/CopyDesk';
import EditorialIndex from './panels/EditorialIndex';
import Article from './panels/Article';
import AboutPanel from './panels/AboutPanel';
import LetterPanel from './panels/LetterPanel';
import TrashPanel from './panels/TrashPanel';
import ManuscriptPanel from './panels/ManuscriptPanel';
import MarketingBiz from './panels/MarketingBiz';
import BusinessDirectory from './panels/BusinessDirectory';
import CreativeDirectory from './panels/CreativeDirectory';

const TITLES: Record<string, string> = {
  'business-directory': 'BUSINESS',
  'creative-directory': 'EDITORIAL & CREATIVE',
  copydesk: 'BRAND_WEB_COPY.html',
  marketing: 'MARKETING_BIZ.html',
  editorial: 'editorial',
  manuscript: 'manuscript.docx',
  about: 'about_kaya',
  letter: 'correspondence',
  trash: 'lost_drafts',
  ...Object.fromEntries(
    issues.map((issue, i) => [
      `issue-${i}`,
      `issue_0${i + 1} — ${issue.title.replace(/\.$/, '').toLowerCase()}`,
    ]),
  ),
};

export default function MobileShell({
  showIntro,
  texture,
  onTexture,
}: {
  showIntro: boolean;
  texture: boolean;
  onTexture: () => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);

  const panel = () => {
    if (openId === 'business-directory') return <BusinessDirectory onOpen={setOpenId} />;
    if (openId === 'creative-directory') return <CreativeDirectory onOpen={setOpenId} />;
    if (openId === 'copydesk') return <CopyDesk />;
    if (openId === 'marketing') return <MarketingBiz />;
    if (openId === 'manuscript') return <ManuscriptPanel />;
    if (openId === 'editorial') {
      return <EditorialIndex onOpenArticle={(i) => setOpenId(`issue-${i}`)} />;
    }
    if (openId === 'about') return <AboutPanel onOpen={setOpenId} />;
    if (openId === 'letter') return <LetterPanel />;
    if (openId === 'trash') return <TrashPanel />;

    const match = openId?.match(/^issue-(\d+)$/);
    if (match) {
      const index = Number(match[1]);
      return <Article issue={issues[index]} index={index} />;
    }

    return null;
  };

  return (
    <div className="relative min-h-[100dvh] overflow-x-hidden bg-sky text-ink">
      {/* Wallpaper */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <img
          src="/wallpaper.jpg"
          alt=""
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-[0.16] blur-[2px] saturate-[0.8]"
        />
        <div className="studio-light absolute inset-0" />
        <div className="grain absolute inset-0" />
      </div>

      {/* Menu bar */}
      <header className="sticky top-0 z-40 flex h-9 items-center gap-3 border-b border-[#4B303B]/40 bg-[#F8E4ED]/95 px-3 shadow-[0_1px_5px_rgba(65,35,48,0.10)] backdrop-blur-sm">
        <button
          onClick={() => setOpenId(null)}
          className="display shrink-0 text-[17px] leading-none"
          aria-label="Back to the desk"
        >
          {site.mark}
        </button>

        <nav aria-label="Main" className="flex min-w-0 items-center gap-3 overflow-x-auto">
          {(
            [
              ['business-directory', 'BUSINESS'],
              ['creative-directory', 'EDITORIAL'],
              ['about', 'ABOUT'],
            ] as [string, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setOpenId(id)}
              className={`meta whitespace-nowrap text-[8px] tracking-[0.1em] transition-opacity hover:opacity-55 ${
                openId === id ? 'underline underline-offset-4' : 'opacity-75'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <span className="flex-1" />

        {showIntro && (
          <button
            onClick={onTexture}
            aria-pressed={texture}
            className="meta shrink-0 text-[8px] tracking-[0.1em] opacity-55"
          >
            [{texture ? '×' : ' '}] crt
          </button>
        )}

        <button
          onClick={() => setOpenId('letter')}
          className="meta shrink-0 whitespace-nowrap text-[8px] font-bold tracking-[0.08em]"
        >
          CONTACT ↗
        </button>
      </header>

      <main className="relative z-10 px-4 pb-16 pt-5">
        {openId ? (
          <>
            <button
              onClick={() => setOpenId(null)}
              className="meta mb-3 text-[9px] tracking-[0.12em] underline underline-offset-4 opacity-70"
            >
              ← back to the desk
            </button>

            <Window
              title={TITLES[openId] ?? 'window'}
              chrome={['business-directory', 'creative-directory', 'copydesk', 'marketing', 'editorial'].includes(openId) ? 'modern' : 'classic'}
              onClose={() => setOpenId(null)}
            >
              {panel()}
            </Window>
          </>
        ) : (
          <>
            <div className="mx-auto w-full max-w-[520px]">
              {showIntro ? (
                <Machine
                  texture={texture}
                  onContinue={() => setOpenId('copydesk')}
                  screenClassName="h-[330px]"
                />
              ) : (
                <Masthead
                  onOpenBusiness={() => setOpenId('business-directory')}
                  onOpenCreative={() => setOpenId('creative-directory')}
                  onOpenAbout={() => setOpenId('about')}
                  onOpenContact={() => setOpenId('letter')}
                />
              )}
            </div>

            <div className="mt-7 grid grid-cols-6 gap-0.5 border-y border-ink/25 py-4">
              {deskItems
                .filter((item) => item.id !== 'fragments' && item.id !== 'trash')
  .map((item) => (
                  <DeskIcon
                    key={item.id}
                    kind={item.id as 'reading' | 'marketing' | 'editorial' | 'manuscript' | 'about' | 'letter'}
                    label={item.label}
                    hint={item.hint}
                    open={false}
                    onOpen={() => setOpenId(item.id === 'reading' ? 'copydesk' : item.id)}
                  />
                ))}
            </div>

            <p className="meta mt-6 text-center text-[8px] leading-[2] tracking-[0.18em] opacity-55">
              {site.name} — {site.volume} · Made slowly
            </p>

            <p className="meta mt-10 text-center text-[8px] leading-[2] opacity-50">
              Tap an icon to open a window.
            </p>
          </>
        )}
      </main>
    </div>
  );
}
