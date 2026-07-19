import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import articles from "../data/articles.json";
import videos from "../data/videos.json";
import about from "../data/about.json";
import contact from "../data/contact.json";
import cases from "../data/cases.json";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const links = [["/", "首页"], ["/about", "关于"], ["/articles", "文章"], ["/cases", "项目"], ["/services", "计划"], ["/videos", "视频"]];
  return <header className="site-header">
    <div className="nav-shell glass">
      <Link to="/" className="brand"><span className="brand-mark">WM</span><span className="brand-copy"><b>王淼</b><small>AI PRACTICE BLOG</small></span></Link>
      <nav id="site-navigation" aria-label="主导航" className={open ? "nav-links is-open" : "nav-links"}>
        {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"}>{label}</NavLink>)}
        <NavLink className="mobile-contact" to="/contact">联系</NavLink>
      </nav>
      <div className="nav-actions">
        <span className="site-status"><span className="status-dot"/>开发完成 · 备案中</span>
        <Link to="/contact" className="contact-link">联系我</Link>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="切换导航" aria-expanded={open} aria-controls="site-navigation">{open ? "×" : "☰"}</button>
      </div>
    </div>
  </header>;
}

function Footer() {
  return <footer className="footer section-pad">
    <div className="wide footer-grid">
      <div><span className="brand-mark light">WM</span><h2>把实践写下来，<br/>成为长期积累。</h2></div>
      <div className="footer-links"><Link to="/about">关于我</Link><Link to="/cases">实践项目</Link><Link to="/articles">文章</Link><Link to="/contact">联系我</Link></div>
      <div className="footer-meta"><p>AI 实践 × 内容创作 × 个人 IP</p><p>大连 / 中国</p><p className="footer-status"><span className="status-dot"/>开发完成 · ICP 备案中</p><p>© 2026 WANG MIAO</p></div>
    </div>
  </footer>;
}

function Shell({ children }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const routeMeta = {
      "/": ["王淼｜AI 实践博客", "记录 AI 工具应用、内容创作、个人 IP 和线下实体数字化过程中的观察与实践。"],
      "/about": ["关于我｜王淼", "从广东到大连，从线下实践到 AI 探索。了解王淼的经历、关注方向与实践方式。"],
      "/articles": ["文章｜王淼 AI 实践博客", "关于 AI 工具、内容创作、个人 IP 与线下实践的长期记录。"],
      "/cases": ["实践项目｜王淼", "展示 AI 个人网站、数字人口播、AI 视频后期和内容复盘系统等真实项目。"],
      "/services": ["探索计划｜王淼", "记录正在进行的主题研究、内容项目与个人作品。"],
      "/videos": ["早期内容档案｜王淼", "保留王淼过去的视频内容，作为表达方式的阶段记录。"],
      "/contact": ["联系我｜王淼", "如果你也关注 AI 工具、内容创作和个人 IP，欢迎与王淼交流。"],
    };
    const [title, description] = routeMeta[pathname] || ["王淼｜AI 实践博客", "王淼的个人网站与 AI 实践博客。"];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:url"]')?.setAttribute("content", `https://wangmiaoonline.top${pathname}`);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://wangmiaoonline.top${pathname}`);
  }, [pathname]);
  return <><a className="skip-link" href="#main-content">跳到主要内容</a><Header/><main id="main-content">{children}</main><Footer/></>;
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
          <h1>把 AI 变成<br/><em>看得见的真实项目</em></h1>
          <p>我把个人网站、数字人、AI 视频后期和内容工作流真正做出来，再记录每个项目从想法到落地的过程。</p>
          <div className="hero-status"><span className="status-dot"/>个人网站已开发完成 · ICP 备案中</div>
          <div className="hero-buttons"><Link className="button primary" to="/cases">查看实践项目 <Arrow/></Link><Link className="button ghost" to="/articles">浏览最新文章</Link></div>
          <div className="hero-proof"><div className="avatar-stack"><span>记</span><span>录</span><span>者</span></div><p><b>持续实践，持续复盘</b><small>让每一次观察与思考都有迹可循</small></p></div>
        </div>
        <div className="hero-visual system-stage">
          <div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>
          <div className="stage-card stage-one glass"><span>PERSONAL SITE</span><b>个人数字名片</b><small>简历 · 作品 · 内容</small></div>
          <div className="stage-card stage-two glass"><span>DIGITAL HUMAN</span><b>数字人口播流程</b><small>形象 · 音色 · 动作</small></div>
          <div className="portrait-card glass"><img src={assetUrl("/images/wang-miao-cartoon.png")} alt="王淼卡通头像"/><div className="portrait-tag"><span>王淼</span><small>AI 实践记录者</small></div></div>
          <div className="stage-card stage-three"><span>AI EDITING</span><b>AI 视频后期</b><small>素材 · 字幕 · 包装</small></div>
          <div className="stage-card stage-four glass"><span>CONTENT SYSTEM</span><b>内容校准工作流</b><small>预测 · 发布 · 复盘</small></div>
          <div className="float-card metric-three"><span>ABOUT ME</span><b>我是王淼，</b><small>an AI project builder<br/>把想法做成真实项目</small></div>
        </div>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </div>
    </section>

    <div className="marquee"><div>POSITIONING <i/> CONTENT SYSTEM <i/> AI EFFICIENCY <i/> LOCAL GROWTH <i/> PERSONAL BRAND <i/> POSITIONING <i/> CONTENT SYSTEM</div></div>

    <section className="statement section-pad"><div className="narrow center"><span className="eyebrow">WHAT I BELIEVE</span><h2>长期记录不是追逐每一个热点，<br/>而是让实践变成<span className="highlight">持续的积累</span>。</h2><p>从定位、选题、表达，到发布、复盘与沉淀，我把散落的经验整理成可以回看、继续思考的实践笔记。</p></div></section>

    <section className="capabilities section-pad"><div className="wide"><SectionHead eyebrow="CURRENT FOCUS" title="我正在记录的三件事" text="从日常使用、内容表达和线下观察中，慢慢积累自己的实践笔记。"/><div className="bento-grid">{pillars.map(item => <article key={item.no} className={`pillar-card ${item.tone}`}><div className="pillar-top"><span>{item.no}</span><b>{item.icon}</b></div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>

    <section className="articles-section section-pad"><div className="wide"><SectionHead eyebrow="SELECTED WRITING" title="最近在写" text="关于短视频增长与内容系统的阶段性思考。" link="/articles" linkText="全部文章"/><div className="article-grid">{articles.map((article, i) => <a key={article.slug} className="article-card glass" href={article.externalUrl} target="_blank" rel="noreferrer" aria-label={`${article.title}（在新窗口打开微信公众号文章）`}><div className="article-cover"><img src={assetUrl(article.cover)} alt={`${article.title}文章封面`} loading="lazy"/><span>0{i+1}</span></div><div className="article-body"><div className="meta"><span>{article.category}</span><time>{article.date}</time></div><h3>{article.title}</h3><p>{article.excerpt}</p><b>前往微信阅读 <Arrow diagonal/></b></div></a>)}</div></div></section>

    <section className="case-teaser section-pad"><div className="wide"><SectionHead eyebrow="REAL PROJECTS" title="这些不是概念，是我已经做过的项目" text="每个项目都从一个真实需求开始，并留下可以回看、继续迭代的过程。" link="/cases" linkText="全部项目"/><div className="case-feature"><div className="case-feature-copy"><span>{cases[0].kicker}</span><h2>{cases[0].title}</h2><p>{cases[0].summary}</p><div className="case-tags">{cases[0].stack.map(item=><small key={item}>{item}</small>)}</div><Link className="button light-button" to="/cases">查看项目记录 <Arrow/></Link></div><div className="case-project-list">{cases.slice(0,3).map((item,i)=><article key={item.slug}><span>0{i+1}</span><div><b>{item.title}</b><small>{item.status}</small></div><i>↗</i></article>)}</div></div></div></section>

    <section className="video-archive section-pad"><div className="wide video-archive-inner"><div><span className="eyebrow">EARLY VIDEO ARCHIVE</span><h2>早期内容实验</h2><p>保留三条早期娱乐内容，作为表达方式的阶段记录。当前重点已经转向 AI 项目与实践过程。</p></div><div className="video-archive-thumbs">{videos.map(video=><img key={video.title} src={assetUrl(video.cover)} alt="" loading="lazy"/>)}</div><Link className="text-link" to="/videos">查看内容档案 <Arrow/></Link></div></section>

    <section className="final-cta section-pad"><div className="wide"><div className="cta-glass project-update glass"><div><span className="eyebrow">PROJECT STATUS</span><h2>网站会和项目一起，<br/>持续更新。</h2></div><div><p>当前版本已经完成开发，正在等待 ICP 备案审核。后续会继续补充真实项目过程、文章和新的 AI 视频作品。</p><div className="update-links"><Link className="button primary" to="/cases">查看实践项目 <Arrow/></Link><Link className="text-link" to="/about">了解我的经历 <Arrow/></Link></div></div></div></div></section>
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
          <img src={assetUrl("/images/wang-miao-cartoon.png")} alt="王淼"/>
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

function Articles() { return <><PageHero index="02" label="WRITING" title="把实践写下来，让思考有迹可循。" intro="关于短视频、内容表达、个人 IP 与 AI 工具应用的长期记录。"/><section className="section-pad"><div className="wide editorial-list">{articles.map((article,i)=><a href={article.externalUrl} target="_blank" rel="noreferrer" className="editorial-item" key={article.slug} aria-label={`${article.title}（在新窗口打开微信公众号文章）`}><div className="editorial-no">0{i+1}</div><div className="editorial-image"><img src={assetUrl(article.cover)} alt={`${article.title}文章封面`} loading="lazy"/></div><div className="editorial-copy"><div className="meta"><span>{article.category}</span><time>{article.date}</time></div><h2>{article.title}</h2><p>{article.excerpt}</p></div><span className="editorial-arrow" aria-hidden="true">↗</span></a>)}</div></section></> }

function ArticleDetail() { const { slug } = useParams(); const article = articles.find(a=>a.slug===slug); if (!article) return <NotFound/>; return <><PageHero index="A" label={article.category} title={article.title} intro={article.excerpt}/><section className="section-pad"><div className="narrow center"><img className="detail-cover" src={assetUrl(article.cover)} alt={`${article.title}文章封面`}/><a className="button primary" href={article.externalUrl} target="_blank" rel="noreferrer">前往微信公众号阅读 <Arrow diagonal/></a></div></section></> }

function Cases() { return <><PageHero index="03" label="PRACTICE" title="把 AI 做成能够被看见、被使用的项目。" intro="这里记录真实项目的需求、实现过程、当前状态和下一步，而不只展示最后一张效果图。"/><section className="section-pad"><div className="wide case-grid">{cases.map((item,i)=><article className="case-card" key={item.slug}><div className="case-card-top"><span>0{i+1} / {item.kicker}</span><small><i/>{item.status}</small></div><h2>{item.title}</h2><p>{item.summary}</p><blockquote>{item.outcome}</blockquote><div className="case-tags">{item.stack.map(tag=><small key={tag}>{tag}</small>)}</div></article>)}</div></section></> }

function Videos() { return <><PageHero index="04" label="EARLY VIDEO ARCHIVE" title="早期内容实验" intro="这里保留过去的娱乐内容作为阶段记录。当前创作重点已经转向 AI 项目与实践过程。"/><section className="section-pad"><div className="wide video-page-grid">{videos.map((video,i)=><a href={video.externalUrl} target="_blank" rel="noreferrer" className="video-page-card" key={video.title} aria-label={`${video.title}（在新窗口打开抖音）`}><div><img src={assetUrl(video.cover)} alt={`${video.title}视频封面`} loading="lazy"/><span className="play" aria-hidden="true">▶</span><small>EP. 0{i+1}</small></div><section><span>早期作品 · {video.date}</span><h2>{video.title}</h2><p>#{video.description}</p><b>抖音观看 <Arrow diagonal/></b></section></a>)}</div></section></> }

function Services() { const items=["AI 工具实践笔记","短视频内容观察","个人 IP 表达研究","线下实体数字化记录"]; return <><PageHero index="05" label="PROJECTS" title="把正在探索的方向，整理成长期计划。" intro="这里用于记录仍在进行中的主题研究、内容项目与个人作品。"/><section className="section-pad"><div className="wide service-grid"><div className="service-intro"><span className="eyebrow">IN PROGRESS</span><h2>探索计划<br/>持续更新中。</h2><p>新的观察、工具使用过程和阶段思考，会逐步整理成文章、案例、视频或可回看的实践笔记。</p><Link to="/articles" className="button primary">浏览实践文章 <Arrow/></Link></div><div className="service-list">{items.map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3><small>ONGOING</small></div>)}</div></div></section></> }

function Contact() {
  const visibleItems = contact.items.filter(item => item.value?.trim() && item.value.trim() !== "待补充");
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

function NotFound() { return <section className="not-found"><span>404</span><h1>这页还在路上</h1><Link className="button primary" to="/">返回首页</Link></section> }

export default function App() { return <Shell><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/articles" element={<Articles/>}/><Route path="/articles/:slug" element={<ArticleDetail/>}/><Route path="/cases" element={<Cases/>}/><Route path="/services" element={<Services/>}/><Route path="/videos" element={<Videos/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Shell> }
