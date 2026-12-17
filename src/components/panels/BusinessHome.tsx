type Props = { onOpen: (id: string) => void };

export default function BusinessHome({ onOpen }: Props) {
  return (
    <main className="business-home">
      <style>{`
        .business-home { min-height:100%; background:#fff; color:#171717; font-family:Arial,Helvetica,sans-serif; }
        .business-home * { box-sizing:border-box; }
        .business-home__inner { max-width:1080px; margin:0 auto; padding:54px clamp(24px,6vw,76px) 64px; }
        .business-home__eyebrow { margin:0 0 28px; font:700 10px/1.4 Arial,sans-serif; letter-spacing:.18em; }
        .business-home h1 { max-width:900px; margin:0; font-family:"Helvetica Neue",Helvetica,Arial,sans-serif; font-size:clamp(48px,7.2vw,88px); line-height:.94; letter-spacing:-.075em; font-weight:800; text-wrap:balance; }
        .business-home__subhead { margin:28px 0 0; font-family:Georgia,"Times New Roman",serif; font-size:clamp(23px,3vw,34px); font-style:italic; line-height:1.15; }
        .business-home__intro { max-width:680px; margin:22px 0 0; color:#393336; font-size:clamp(17px,1.8vw,20px); line-height:1.55; }
        .business-home__services { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin-top:58px; }
        .business-home__service { min-height:176px; padding:22px; background:#f4f0ef; }
        .business-home__service:nth-child(2) { background:#f8eaf0; }
        .business-home__service:nth-child(3) { background:#eeedf5; }
        .business-home__service span { display:block; margin-bottom:30px; font:700 9px/1 Arial,sans-serif; letter-spacing:.14em; opacity:.58; }
        .business-home__service h2 { margin:0 0 9px; font-size:clamp(20px,2.2vw,26px); line-height:1; letter-spacing:-.055em; }
        .business-home__service p { margin:0; color:#51464c; font-size:15px; line-height:1.4; }
        .business-home__links { display:flex; flex-wrap:wrap; gap:12px; margin-top:34px; }
        .business-home__link { display:inline-flex; align-items:center; gap:20px; padding:15px 18px; border:1px solid #171717; background:transparent; color:#171717; font:700 10px/1 Arial,sans-serif; letter-spacing:.1em; cursor:pointer; transition:background .2s ease,color .2s ease; }
        .business-home__link:hover { background:#171717; color:#fff; }
        .business-home__signature { margin:56px 0 0; padding-top:16px; border-top:1px solid #ded8da; color:#6b5e64; font:9px/1.5 Arial,sans-serif; letter-spacing:.14em; }
        @media(max-width:700px) {
          .business-home__inner { padding-top:34px; }
          .business-home__services { grid-template-columns:1fr; margin-top:40px; }
          .business-home__service { min-height:auto; }
          .business-home__service span { margin-bottom:18px; }
        }
      `}</style>
      <div className="business-home__inner">
        <p className="business-home__eyebrow">CANDY APPLE&nbsp;&nbsp; / &nbsp;&nbsp;CREATIVE WRITING & BRAND STUDIO</p>
        <h1>WRITING THAT DRAWS THEM IN. STRATEGY THAT WINS THEM OVER.</h1>
        <p className="business-home__subhead">Creative writing meets commercial thinking.</p>
        <p className="business-home__intro">
          I help businesses develop distinctive voices, communicate their value, and create writing that gives people a reason to pay attention — and a reason to take action.
        </p>
        <section className="business-home__services" aria-label="What the work does">
          <article className="business-home__service">
            <span>01 / ATTENTION</span>
            <h2>Give them something worth reading.</h2>
            <p>Distinctive brand voice, engaging website copy, and editorial content that draws people in.</p>
          </article>
          <article className="business-home__service">
            <span>02 / TRUST</span>
            <h2>Give them a reason to believe.</h2>
            <p>Clear messaging that makes your value understandable, credible, and memorable.</p>
          </article>
          <article className="business-home__service">
            <span>03 / ACTION</span>
            <h2>Give them a reason to say yes.</h2>
            <p>Strategic writing that guides readers towards the next meaningful step.</p>
          </article>
        </section>
        <div className="business-home__links">
          <button className="business-home__link" onClick={() => onOpen('copydesk')}>BRAND & WEB COPY <span>↗</span></button>
          <button className="business-home__link" onClick={() => onOpen('marketing')}>MARKETING & B2B WORK <span>↗</span></button>
          <button className="business-home__link" onClick={() => onOpen('letter')}>LET'S WORK TOGETHER <span>↗</span></button>
        </div>
        <p className="business-home__signature">CANDY APPLE — A CREATIVE WRITING & BRAND STUDIO BY KAYA CARMEN</p>
      </div>
    </main>
  );
}
