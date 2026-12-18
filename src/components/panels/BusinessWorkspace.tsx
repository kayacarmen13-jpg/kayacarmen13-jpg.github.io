import CopyDesk from './CopyDesk';
import MarketingBiz from './MarketingBiz';
import BusinessDirectory from './BusinessDirectory';
import Offering from './Offering';

export type BusinessTab = 'overview' | 'copydesk' | 'marketing' | 'offering';

export default function BusinessWorkspace({
  activeTab,
  focusSection,
  onTabChange,
  onOpen,
  onOpenPost,
}: {
  activeTab: BusinessTab;
  focusSection?: string | null;
  onTabChange: (tab: BusinessTab) => void;
  onOpen: (id: string) => void;
  onOpenPost: (index: number) => void;
}) {
  const tabs: { id: BusinessTab; label: string }[] = [
    { id: 'overview', label: 'OVERVIEW' },
    { id: 'marketing', label: 'B2B & MARKETING' },
    { id: 'copydesk', label: 'BRAND & WEB COPY' },
    { id: 'offering', label: 'THE OFFERING' },
  ];

  return (
    <main className="business-workspace">
      <style>{`
        .business-workspace {
          min-height: 100%;
          background: #fbfaf7;
          color: #191617;
        }

        .business-workspace__tabs {
          position: sticky;
          top: 0;
          z-index: 20;
          display: flex;
          align-items: flex-end;
          gap: 5px;
          padding: 12px 24px 0;
          border-bottom: 1px solid #d9c7cf;
          background: rgba(255, 250, 251, .97);
          backdrop-filter: blur(12px);
        }

        .business-workspace__tab {
          position: relative;
          padding: 12px 17px 11px;
          border: 1px solid #d9c7cf;
          border-bottom: 0;
          border-radius: 8px 8px 0 0;
          background: linear-gradient(180deg, #f0e7eb 0%, #e8dce2 100%);
          color: #76636c;
          font: 700 9px/1.2 Arial, sans-serif;
          letter-spacing: .10em;
          white-space: nowrap;
          cursor: pointer;
          transition: background 180ms ease, color 180ms ease;
        }

        .business-workspace__tab:hover {
          background: linear-gradient(180deg, #fff8fb 0%, #f7eaf0 100%);
          color: #a65f7d;
        }

        .business-workspace__tab[aria-selected="true"] {
          z-index: 2;
          margin-bottom: -1px;
          padding-top: 14px;
          padding-bottom: 12px;
          border-color: #d9c7cf;
          background: #fbfaf7;
          color: #191617;
        }


        /* The Offering tab: a small mother-of-pearl detail */
        .business-workspace__tab.business-workspace__tab--offering {
          border-color: rgba(205,174,198,.62);
          background:
            linear-gradient(115deg,
              rgba(255,255,255,.96) 0%,
              rgba(250,231,241,.92) 34%,
              rgba(235,230,247,.9) 68%,
              rgba(227,242,245,.94) 100%);
          color: #70566b;
          box-shadow:
            inset 0 1px 0 rgba(255,255,255,.98),
            0 1px 4px rgba(143,112,143,.07);
          transition: background 180ms ease, color 180ms ease, box-shadow 180ms ease;
        }

        .business-workspace__tab.business-workspace__tab--offering:hover {
          background:
            linear-gradient(115deg,
              #fff 0%,
              #f9e6f0 34%,
              #eee9f8 68%,
              #e9f5f6 100%);
          color: #9a6280;
          box-shadow:
            inset 0 1px 0 white,
            0 2px 8px rgba(174,139,171,.13);
        }

        .business-workspace__tab.business-workspace__tab--offering[aria-selected="true"] {
          border-color: rgba(197,160,190,.72);
          background:
            radial-gradient(ellipse at 18% 0%, rgba(255,255,255,.98), transparent 60%),
            linear-gradient(115deg,
              #fffafd 0%,
              #f8e8f1 34%,
              #eee9f8 68%,
              #eaf4f5 100%);
          color: #352a36;
          box-shadow:
            inset 0 1px 0 white,
            inset 0 -1px 0 rgba(205,181,204,.18),
            0 -2px 9px rgba(195,165,195,.1);
        }

        .business-workspace__tab.business-workspace__tab--offering::before {
          content: "";
          position: absolute;
          top: 0;
          left: 12%;
          right: 12%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,.98),
            rgba(221,195,226,.8),
            rgba(255,255,255,.98),
            transparent
          );
          pointer-events: none;
        }

        .business-workspace__tab.business-workspace__tab--offering:focus-visible {
          outline: 2px solid rgba(181,139,174,.75);
          outline-offset: 2px;
        }

        .business-workspace__content[hidden] {
          display: none;
        }

        @media (max-width: 560px) {
          .business-workspace__tabs {
            padding: 10px 8px 0;
            gap: 3px;
            overflow-x: auto;
          }
          .business-workspace__tab {
            padding: 11px 10px 10px;
            font-size: 8px;
          }
        }
      `}</style>

      <nav className="business-workspace__tabs" aria-label="Business sections">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`business-workspace__tab ${
              tab.id === 'offering' ? 'business-workspace__tab--offering' : ''
            }`}
            aria-selected={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="business-workspace__content" hidden={activeTab !== 'overview'}>
        <BusinessDirectory onOpen={onOpen} />
      </div>

      <div className="business-workspace__content" hidden={activeTab !== 'copydesk'}>
        <CopyDesk />
      </div>

      <div className="business-workspace__content" hidden={activeTab !== 'marketing'}>
        <MarketingBiz onOpenPost={onOpenPost} focusSection={focusSection} />
      </div>

      <div className="business-workspace__content" hidden={activeTab !== 'offering'}>
        <Offering onContact={() => onOpen('letter')} />
      </div>
    </main>
  );
}
