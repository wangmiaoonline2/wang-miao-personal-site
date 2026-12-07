import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import articles from "../data/articles.json";
import videos from "../data/videos.json";
import about from "../data/about.json";
import contact from "../data/contact.json";
import ResumePage from "./ResumePage";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const links = [["/site", "首页"], ["/about", "关于"], ["/articles", "文章"], ["/cases", "记录"], ["/services", "计划"], ["/videos", "视频"], ["/resume", "个人简历"]];
  return <header className="site-header">
    <div className="nav-shell glass">
      <Link to="/site" className="brand"><span className="brand-mark">WM</span><span className="brand-copy"><b>王淼</b><small>AI PRACTICE BLOG</small></span></Link>
      <nav className={open ? "nav-links is-open" : "nav-links"}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
        <NavLink className="mobile-contact" to="/contact">联系</NavLink>
      </nav>
      <div className="nav-actions">
        <Link to="/contact" className="contact-link"><span className="status-dot"/>联系我</Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="切换导航">{open ? "×" : "☰"}</button>
      </div>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer section-pad">
    <div className="wide footer-grid">
      <div><span className="brand-mark light">WM</span><h2>把实践写下来，<br/>成为长期积累。</h2></div>
      <div className="footer-links"><Link to="/about">关于我</Link><Link to="/articles">文章</Link><Link to="/videos">视频</Link><Link to="/contact">联系我</Link></div>
      <div className="footer-meta"><p>AI 实践 × 内容创作 × 个人 IP</p><p>大连 / 中国</p><p><a className="icp-link" href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">辽ICP备2026016260号</a></p><p>© 2026 WANG MIAO</p></div>
    </div>
  </footer>;
}

function Shell({ children }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return <><Header/><main>{children}</main><Footer/></>;
}

function SectionHead({ eyebrow, title, text, link, linkText }) {
  return <div className="section-head">
    <div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
    {link && <Link className="text-link" to={link}>{linkText}<Arrow/></Link>}
  </div>;
}

function Home() {
  const pillars = [
    { no:"01", title:"线下实体数字化", text:"观察线下实体如何通过内容建立自己的数字化表达与长期入口。", icon:"↗", tone:"orange" },
    { no:"02", title:"个人 IP 建设", text:"从定位到表达，记录专业经验如何沉淀为长期、可信的个人内容。", icon:"◎", tone:"cream" },
    { no:"03", title:"AI 工具应用", text:"在选题、写作、资料整理和复盘中实践 AI，记录真实的使用过程。", icon:"✦", tone:"dark" },
  ];
  return <>
    <section className="hero-wrap">
      <div className="hero wide">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="grain"/>
        <div className="hero-copy">
          <div className="hero-kicker"><span className="status-dot light"/>WANG MIAO · AI PRACTICE BLOG</div>
          <h1>把 AI 变成<br/><em>可复制的增长系统</em></h1>
          <p>在广东漂泊三年，回到家乡大连。持续记录 AI 工具应用、内容创作、个人 IP 和线下实体数字化过程中的真实观察与实践。</p>
          <div className="hero-buttons"><Link className="button primary" to="/about">了解我的故事 <Arrow/></Link><Link className="button ghost" to="/articles">浏览最新文章</Link><Link className="button resume-button" to="/resume">打开个人简历 ↗</Link></div>
          <div className="hero-proof"><div className="avatar-stack"><span>记</span><span>录</span><span>者</span></div><p><b>持续实践，持续复盘</b><small>让每一次观察与思考都有迹可循</small></p></div>
        </div>
        <div className="hero-visual system-stage">
          <div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>
          <div className="stage-card stage-one glass"><span>POSITIONING</span><b>定位先于表达</b><small>找到内容创作的起点</small></div>
          <div className="stage-card stage-two glass"><span>CONTENT NOTES</span><b>持续内容记录</b><small>选题 · 表达 · 沉淀</small></div>
          <div className="portrait-card glass"><img src="/images/wang-miao-cartoon.png" alt="王淼卡通头像"/><div className="portrait-tag"><span>王淼</span><small>AI 实践记录者</small></div></div>
          <div className="stage-card stage-three"><span>AI PRACTICE</span><b>AI 工具应用</b><small>从尝试到复盘</small></div>
          <div className="stage-card stage-four glass"><span>LOCAL STORIES</span><b>线下数字化</b><small>观察真实业务变化</small></div>
          <div className="float-card metric-three"><span>ABOUT ME</span><b>我是 王淼，</b><small>a growth operator<br/>在广东漂泊三年，回到家乡</small></div>
        </div>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </div>
    </section>

    <div className="marquee"><div>POSITIONING <i/> CONTENT SYSTEM <i/> AI EFFICIENCY <i/> LOCAL GROWTH <i/> PERSONAL BRAND <i/> POSITIONING <i/> CONTENT SYSTEM</div></div>

    <section className="statement section-pad"><div className="narrow center"><span className="eyebrow">WHAT I BELIEVE</span><h2>长期记录不是追逐每一个热点，<br/>而是让实践变成<span className="highlight">持续的积累</span>。</h2><p>从定位、选题、表达，到发布、复盘与沉淀，我把散落的经验整理成可以回看、继续思考的实践笔记。</p></div></section>

    <section className="capabilities section-pad"><div className="wide"><SectionHead eyebrow="CURRENT FOCUS" title="我正在记录的三件事" text="从日常使用、内容表达和线下观察中，慢慢积累自己的实践笔记。"/><div className="bento-grid">{pillars.map(item => <article key={item.no} className={`pillar-card ${item.tone}`}><div className="pillar-top"><span>{item.no}</span><b>{item.icon}</b></div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>

    <section className="articles-section section-pad"><div className="wide"><SectionHead eyebrow="SELECTED WRITING" title="最近在写" text="关于短视频增长与内容系统的阶段性思考。" link="/articles" linkText="全部文章"/><div className="article-grid">{articles.map((article, i) => <a key={article.slug} className="article-card glass" href={article.externalUrl} target="_blank" rel="noreferrer"><div className="article-cover"><img src={article.cover} alt="" loading="lazy"/><span>0{i+1}</span></div><div className="article-body"><div className="meta"><span>{article.category}</span><time>{article.date}</time></div><h3>{article.title}</h3><p>{article.excerpt}</p><b>前往微信阅读 <Arrow diagonal/></b></div></a>)}</div></div></section>

    <section className="case-teaser section-pad"><div className="wide"><div className="case-panel"><div><span className="eyebrow light-text">PRACTICE NOTES</span><h2>实践记录，<br/>正在整理。</h2><p>这里会逐步收录真实过程中的观察、方法、问题与阶段复盘。</p><Link className="button light-button" to="/cases">查看实践记录 <Arrow/></Link></div><div className="case-orb"><span>COMING</span><b>SOON</b><i/></div></div></div></section>

    <section className="videos-section section-pad"><div className="wide"><SectionHead eyebrow="VIDEO STORIES" title="欢迎宿主体验地球 online" text="用轻松的内容实验，探索表达与传播的更多可能。" link="/videos" linkText="全部视频"/><div className="video-grid">{videos.map((video, i) => <a href={video.externalUrl} target="_blank" rel="noreferrer" className="video-card" key={video.title}><div className="video-image"><img src={video.cover} alt="" loading="lazy"/><span className="play">▶</span><small>0{i+1}</small></div><div><span>DOUYIN · {video.date}</span><h3>{video.title}</h3><p>#{video.description}</p></div></a>)}</div></div></section>

    <section className="final-cta section-pad"><div className="wide"><div className="cta-glass glass"><div><span className="eyebrow">SAY HELLO</span><h2>如果你也在探索，<br/>欢迎来聊一聊。</h2></div><div><p>{contact.intro}</p><Link className="round-link" to="/contact"><span>联系我</span><Arrow diagonal/></Link></div></div></div></section>
  </>;
}

function PageHero({ index, label, title, intro }) {
  return <section className="page-hero section-pad"><div className="wide"><div className="page-hero-inner"><span className="page-index">{index}</span><div><span className="eyebrow">{label}</span><h1>{title}</h1><p>{intro}</p></div><div className="page-orb"/></div></div></section>;
}

function About() {
  return <>
    <PageHero
      index="01"
      label="MY STORY"
      title={<>从广东到大连，<br/>从线下实践<br className="mobile-break"/>到 AI 探索</>}
      intro={about.summary}
    />

    <section className="section-pad">
      <div className="wide about-grid">
        <div className="about-photo">
          <img src="/images/wang-miao-cartoon.png" alt="王淼"/>
          <div><b>{about.name}</b><span>{about.nameEn}</span></div>
        </div>
        <div className="about-content about-prose">
          <span className="eyebrow">MY STORY</span>
          <h2>从线下实践，<br/>到长期记录。</h2>
          <p className="lead-paragraph">{about.summary}</p>
          {about.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>

    <section className="about-directions section-pad">
      <div className="wide">
        <SectionHead eyebrow="CURRENT FOCUS" title="我关注的方向" text="这些方向来自日常使用、内容表达和线下实践，也会随着新的观察继续变化。"/>
        <div className="focus-grid">
          {about.directions.map((item, index) => <article className="focus-card" key={item.title}>
            <div><span>0{index + 1}</span><i>✦</i></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section-pad">
      <div className="wide why-grid">
        <div><span className="eyebrow">WHY THIS WEBSITE</span><h2>为什么建立<br/>这个网站？</h2></div>
        <div className="why-copy">{about.websiteReason.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
    </section>

    <section className="process section-pad">
      <div className="wide">
        <div className="practice-head">
          <div><span className="eyebrow">MY PRACTICE</span><h2>我的实践方式</h2><p>{about.practiceIntro}</p></div>
          <blockquote><span>“</span>{about.belief}<br/><b>{about.beliefHighlight}</b></blockquote>
        </div>
        <div className="process-list">{about.workflow.map((step,i)=><div key={step}><span>0{i+1}</span><b>{step}</b><i/></div>)}</div>
      </div>
    </section>
  </>;
}

function Articles() { return <><PageHero index="02" label="WRITING" title="把实践写下来，让思考有迹可循。" intro="关于短视频、内容表达、个人 IP 与 AI 工具应用的长期记录。"/><section className="section-pad"><div className="wide editorial-list">{articles.map((article,i)=><a href={article.externalUrl} target="_blank" rel="noreferrer" className="editorial-item" key={article.slug}><div className="editorial-no">0{i+1}</div><div className="editorial-image"><img src={article.cover} alt=""/></div><div className="editorial-copy"><div className="meta"><span>{article.category}</span><time>{article.date}</time></div><h2>{article.title}</h2><p>{article.excerpt}</p></div><span className="editorial-arrow">↗</span></a>)}</div></section></> }

function ArticleDetail() { const { slug } = useParams(); const article = articles.find(a=>a.slug===slug); if (!article) return <NotFound/>; return <><PageHero index="A" label={article.category} title={article.title} intro={article.excerpt}/><section className="section-pad"><div className="narrow center"><img className="detail-cover" src={article.cover} alt=""/><a className="button primary" href={article.externalUrl} target="_blank" rel="noreferrer">前往微信公众号阅读 <Arrow diagonal/></a></div></section></> }

function Cases() { return <><PageHero index="03" label="PRACTICE" title="让每一次实践，都留下可以回看的过程。" intro="实践记录正在整理。这里会收录问题、观察、方法与阶段复盘。"/><section className="section-pad"><div className="wide empty-state glass"><div className="empty-symbol">＋</div><span>PRACTICE NOTES</span><h2>待上传</h2><p>实践笔记与阶段复盘正在整理中</p></div></section></> }

function Videos() { return <><PageHero index="04" label="VIDEOS" title="欢迎宿主体验地球 online" intro="点击卡片，前往抖音观看完整作品。"/><section className="section-pad"><div className="wide video-page-grid">{videos.map((video,i)=><a href={video.externalUrl} target="_blank" rel="noreferrer" className="video-page-card" key={video.title}><div><img src={video.cover} alt=""/><span className="play">▶</span><small>EP. 0{i+1}</small></div><section><span>王的朋友圈 · {video.date}</span><h2>{video.title}</h2><p>#{video.description}</p><b>抖音观看 <Arrow diagonal/></b></section></a>)}</div></section></> }

function Services() { const items=["AI 工具实践笔记","短视频内容观察","个人 IP 表达研究","线下实体数字化记录"]; return <><PageHero index="05" label="PROJECTS" title="把正在探索的方向，整理成长期计划。" intro="这里用于记录仍在进行中的主题研究、内容项目与个人作品。"/><section className="section-pad"><div className="wide service-grid"><div className="service-intro"><span className="eyebrow">IN PROGRESS</span><h2>探索计划<br/>持续更新中。</h2><p>新的观察、工具使用过程和阶段思考，会逐步整理成文章、案例、视频或可回看的实践笔记。</p><Link to="/articles" className="button primary">浏览实践文章 <Arrow/></Link></div><div className="service-list">{items.map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3><small>ONGOING</small></div>)}</div></div></section></> }

function Contact() {
  const visibleItems = contact.items.filter(item => item.value?.trim());
  return <>
    <PageHero index="06" label="CONTACT" title="联系我" intro={contact.intro}/>
    <section className="section-pad">
      <div className="wide contact-grid">
        <div className="contact-list">{visibleItems.map((item,i)=><div key={item.label}><span>0{i+1} / {item.label}</span><b className={item.value === "待补充" ? "pending-value" : ""}>{item.value}</b></div>)}</div>
        <div className="contact-note"><span className="eyebrow">ADD WECHAT</span><h2>添加微信时，<br/>可以简单说明：</h2><ol>{contact.wechatPrompts.map((x,i)=><li key={x}><span>{i+1}</span>{x}</li>)}</ol></div>
      </div>
    </section>
  </>;
}

function EntryGate() {
  const choices = [
    { no: "01", title: "个人网站", en: "PERSONAL WEBSITE", text: "进入王淼的 AI 实践博客，查看文章、案例、视频与联系方式。", to: "/site", tone: "entry-card-orange", action: "进入网站" },
    { no: "02", title: "个人简历", en: "PERSONAL RESUME", text: "查看徐世杰的线上运营、新媒体运营与短视频运营履历。", to: "/resume", tone: "entry-card-blue", action: "查看简历" },
    { no: "03", title: "抖音工作台", en: "DOUYIN WORKBENCH", text: "搭建公司账号运营工作台（2），内容运营、账号数据与短视频工作流入口正在整理中。", to: "/douyin-workbench", tone: "entry-card-yellow", action: "即将开放" },
  ];
  return <main className="entry-gate">
    <div className="entry-noise"/>
    <header className="entry-header"><span className="entry-logo">WM</span><span><b>王淼 · 徐世杰</b><small>PERSONAL DIGITAL SPACE</small></span><span className="entry-status"><i/>ONLINE</span></header>
    <section className="entry-intro"><span className="eyebrow">CHOOSE YOUR SPACE</span><h1>从这里开始，<br/><em>选择一个入口。</em></h1><p>个人网站、个人简历与抖音工作台，正在慢慢长成一个完整的创作者工作空间。</p></section>
    <section className="entry-card-stage">{choices.map((choice) => <Link className={`entry-card ${choice.tone}`} to={choice.to} key={choice.no}><div className="entry-card-top"><b>{choice.no}</b><span>↗</span></div><div className="entry-card-art"><div className="entry-orbit"/><div className="entry-orb">{choice.no === "01" ? "WM" : choice.no === "02" ? "SJ" : "▶"}</div></div><div className="entry-card-copy"><small>{choice.en}</small><h2>{choice.title}</h2><p>{choice.text}</p><strong>{choice.action} <span>↗</span></strong></div></Link>)}</section>
    <footer className="entry-footer"><span>SELECT AN ENTRY POINT</span><span>© 2026 WANG MIAO / XU SHIJIE</span></footer>
  </main>;
}

function DouyinWorkbench() { return <section className="workbench-placeholder"><div className="workbench-mark">03</div><span className="eyebrow">DOUYIN WORKBENCH</span><h1>抖音工作台<br/><em>搭建公司账号运营工作台（2）</em></h1><p>当前工作台建设主题：搭建公司账号运营工作台（2）。这里后续将放入账号管理、内容选题、脚本、发布和数据复盘工具。入口已经预留，后续设计完成后直接更新。</p><Link className="button primary" to="/">返回入口页 <Arrow/></Link></section> }

function NotFound() { return <section className="not-found"><span>404</span><h1>这页还在路上</h1><Link className="button primary" to="/">返回入口页</Link></section> }

export default function App() { const { pathname } = useLocation(); if (pathname === "/resume") return <ResumePage/>; if (pathname === "/douyin-workbench") return <DouyinWorkbench/>; return <Routes><Route path="/" element={<EntryGate/>}/><Route path="/site" element={<Shell><Home/></Shell>}/><Route path="/about" element={<Shell><About/></Shell>}/><Route path="/articles" element={<Shell><Articles/></Shell>}/><Route path="/articles/:slug" element={<Shell><ArticleDetail/></Shell>}/><Route path="/cases" element={<Shell><Cases/></Shell>}/><Route path="/services" element={<Shell><Services/></Shell>}/><Route path="/videos" element={<Shell><Videos/></Shell>}/><Route path="/contact" element={<Shell><Contact/></Shell>}/><Route path="*" element={<NotFound/>}/></Routes> }
