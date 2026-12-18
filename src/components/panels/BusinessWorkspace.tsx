import CopyDesk from './CopyDesk';
import MarketingBiz from './MarketingBiz';
import BusinessDirectory from './BusinessDirectory';

export type BusinessTab = 'overview' | 'copydesk' | 'marketing';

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
            className="business-workspace__tab"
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
    </main>
  );
}
