import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import articles from "../data/articles.json";
import videos from "../data/videos.json";
import about from "../data/about.json";
import contact from "../data/contact.json";

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  const links = [["/", "首页"], ["/about", "关于"], ["/articles", "文章"], ["/cases", "案例"], ["/services", "服务"], ["/videos", "视频"]];
  return <header className="site-header">
    <div className="nav-shell glass">
      <Link to="/" className="brand"><span className="brand-mark">WM</span><span className="brand-copy"><b>王淼</b><small>GROWTH OPERATOR</small></span></Link>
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
      <div><span className="brand-mark light">WM</span><h2>让增长成为<br/>可持续的能力。</h2></div>
      <div className="footer-links"><Link to="/about">关于我</Link><Link to="/articles">文章</Link><Link to="/videos">视频</Link><Link to="/contact">联系我</Link></div>
      <div className="footer-meta"><p>线下实体 × 个人IP × AI提效</p><p>大连 / 中国</p><p>© 2026 WANG MIAO</p></div>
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
    { no:"01", title:"线下实体增长", text:"把内容、流量与真实业务连接起来，让获客不再依赖偶然。", icon:"↗", tone:"orange" },
    { no:"02", title:"个人IP搭建", text:"从定位到表达，把你的专业能力沉淀成可持续的内容资产。", icon:"◎", tone:"cream" },
    { no:"03", title:"AI内容提效", text:"用AI重构选题、脚本与复盘流程，让团队稳定生产优质内容。", icon:"✦", tone:"dark" },
  ];
  return <>
    <section className="hero-wrap">
      <div className="hero wide">
        <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="grain"/>
        <div className="hero-copy">
          <div className="hero-kicker"><span className="status-dot light"/>WANG MIAO · GROWTH OPERATOR</div>
          <h1>把 AI 变成<br/><em>可复制的增长系统</em></h1>
          <p>在广东漂泊三年，回到家乡大连。专注线下实体、个人IP与AI内容提效，用真实实践找到增长的确定性。</p>
          <div className="hero-buttons"><Link className="button primary" to="/about">了解我的方法 <Arrow/></Link><Link className="button ghost" to="/articles">浏览最新文章</Link></div>
          <div className="hero-proof"><div className="avatar-stack"><span>实</span><span>践</span><span>派</span></div><p><b>持续实践，持续复盘</b><small>让每一次内容投入都有迹可循</small></p></div>
        </div>
        <div className="hero-visual system-stage">
          <div className="portrait-orbit orbit-a"/><div className="portrait-orbit orbit-b"/>
          <div className="stage-card stage-one glass"><span>POSITIONING</span><b>定位先于流量</b><small>找到内容增长的起点</small></div>
          <div className="stage-card stage-two glass"><span>CONTENT SYSTEM</span><b>稳定内容输出</b><small>选题 · 脚本 · 发布</small></div>
          <div className="portrait-card glass"><img src="/images/wang-miao-cartoon.png" alt="王淼卡通头像"/><div className="portrait-tag"><span>王淼</span><small>AI 增长实践派</small></div></div>
          <div className="stage-card stage-three"><span>AI WORKFLOW</span><b>内容效率系统</b><small>从选题到复盘</small></div>
          <div className="stage-card stage-four glass"><span>LOCAL GROWTH</span><b>线下实体获客</b><small>流量连接真实业务</small></div>
          <div className="float-card metric-three"><span>ABOUT ME</span><b>我是 王淼，</b><small>a growth operator<br/>在广东漂泊三年，回到家乡</small></div>
        </div>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </div>
    </section>

    <div className="marquee"><div>POSITIONING <i/> CONTENT SYSTEM <i/> AI EFFICIENCY <i/> LOCAL GROWTH <i/> PERSONAL BRAND <i/> POSITIONING <i/> CONTENT SYSTEM</div></div>

    <section className="statement section-pad"><div className="narrow center"><span className="eyebrow">WHAT I BELIEVE</span><h2>增长不是追逐每一个热点，<br/>而是建立一套<span className="highlight">越做越轻松</span>的系统。</h2><p>从定位、选题、脚本到发布与复盘，我把散落的经验整理成可执行、可衡量、可迭代的方法。</p></div></section>

    <section className="capabilities section-pad"><div className="wide"><SectionHead eyebrow="CAPABILITIES" title="我正在做的三件事" text="不是泛泛而谈的咨询，而是在真实业务里一起找到答案。"/><div className="bento-grid">{pillars.map(item => <article key={item.no} className={`pillar-card ${item.tone}`}><div className="pillar-top"><span>{item.no}</span><b>{item.icon}</b></div><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></section>

    <section className="articles-section section-pad"><div className="wide"><SectionHead eyebrow="SELECTED WRITING" title="最近在写" text="关于短视频增长与内容系统的阶段性思考。" link="/articles" linkText="全部文章"/><div className="article-grid">{articles.map((article, i) => <a key={article.slug} className="article-card glass" href={article.externalUrl} target="_blank" rel="noreferrer"><div className="article-cover"><img src={article.cover} alt="" loading="lazy"/><span>0{i+1}</span></div><div className="article-body"><div className="meta"><span>{article.category}</span><time>{article.date}</time></div><h3>{article.title}</h3><p>{article.excerpt}</p><b>前往微信阅读 <Arrow diagonal/></b></div></a>)}</div></div></section>

    <section className="case-teaser section-pad"><div className="wide"><div className="case-panel"><div><span className="eyebrow light-text">CASE LIBRARY</span><h2>真实案例，<br/>正在整理。</h2><p>我会把有效的方法、踩过的坑和关键数据完整沉淀下来。</p><Link className="button light-button" to="/cases">查看案例库 <Arrow/></Link></div><div className="case-orb"><span>COMING</span><b>SOON</b><i/></div></div></div></section>

    <section className="videos-section section-pad"><div className="wide"><SectionHead eyebrow="VIDEO STORIES" title="欢迎宿主体验地球 online" text="用轻松的内容实验，探索表达与传播的更多可能。" link="/videos" linkText="全部视频"/><div className="video-grid">{videos.map((video, i) => <a href={video.externalUrl} target="_blank" rel="noreferrer" className="video-card" key={video.title}><div className="video-image"><img src={video.cover} alt="" loading="lazy"/><span className="play">▶</span><small>0{i+1}</small></div><div><span>DOUYIN · {video.date}</span><h3>{video.title}</h3><p>#{video.description}</p></div></a>)}</div></div></section>

    <section className="final-cta section-pad"><div className="wide"><div className="cta-glass glass"><div><span className="eyebrow">LET'S BUILD</span><h2>有具体问题，<br/>我们聊一聊。</h2></div><div><p>{contact.intro}</p><Link className="round-link" to="/contact"><span>联系我</span><Arrow diagonal/></Link></div></div></div></section>
  </>;
}

function PageHero({ index, label, title, intro }) {
  return <section className="page-hero section-pad"><div className="wide"><div className="page-hero-inner"><span className="page-index">{index}</span><div><span className="eyebrow">{label}</span><h1>{title}</h1><p>{intro}</p></div><div className="page-orb"/></div></div></section>;
}

function About() {
  return <><PageHero index="01" label="ABOUT" title="在真实业务里，反复验证增长方法。" intro={about.summary}/><section className="section-pad"><div className="wide about-grid"><div className="about-photo"><img src="/images/wang-miao-cartoon.png" alt="王淼"/><div><b>{about.name}</b><span>{about.nameEn}</span></div></div><div className="about-content"><span className="eyebrow">MY STORY</span><h2>在广东漂泊三年，<br/>现在，回到家乡。</h2><p>{about.audience}</p><p>{about.focus}</p><div className="belief">“{about.belief}<br/><b>{about.beliefHighlight}</b>”</div></div></div></section><section className="process section-pad"><div className="wide"><SectionHead eyebrow="MY PROCESS" title="从策略到复盘"/><div className="process-list">{about.workflow.map((step,i)=><div key={step}><span>0{i+1}</span><b>{step}</b><i/></div>)}</div></div></section></>;
}

function Articles() { return <><PageHero index="02" label="WRITING" title="把实践写下来，让经验可以被复用。" intro="关于短视频、账号定位、内容系统与AI提效的长期记录。"/><section className="section-pad"><div className="wide editorial-list">{articles.map((article,i)=><a href={article.externalUrl} target="_blank" rel="noreferrer" className="editorial-item" key={article.slug}><div className="editorial-no">0{i+1}</div><div className="editorial-image"><img src={article.cover} alt=""/></div><div className="editorial-copy"><div className="meta"><span>{article.category}</span><time>{article.date}</time></div><h2>{article.title}</h2><p>{article.excerpt}</p></div><span className="editorial-arrow">↗</span></a>)}</div></section></> }

function ArticleDetail() { const { slug } = useParams(); const article = articles.find(a=>a.slug===slug); if (!article) return <NotFound/>; return <><PageHero index="A" label={article.category} title={article.title} intro={article.excerpt}/><section className="section-pad"><div className="narrow center"><img className="detail-cover" src={article.cover} alt=""/><a className="button primary" href={article.externalUrl} target="_blank" rel="noreferrer">前往微信公众号阅读 <Arrow diagonal/></a></div></section></> }

function Cases() { return <><PageHero index="03" label="CASES" title="让每个结果，都能解释过程。" intro="案例库正在整理。这里将记录问题、方法、行动与真实结果。"/><section className="section-pad"><div className="wide empty-state glass"><div className="empty-symbol">＋</div><span>CASE LIBRARY</span><h2>待上传</h2><p>真实案例与阶段复盘正在整理中</p></div></section></> }

function Videos() { return <><PageHero index="04" label="VIDEOS" title="欢迎宿主体验地球 online" intro="点击卡片，前往抖音观看完整作品。"/><section className="section-pad"><div className="wide video-page-grid">{videos.map((video,i)=><a href={video.externalUrl} target="_blank" rel="noreferrer" className="video-page-card" key={video.title}><div><img src={video.cover} alt=""/><span className="play">▶</span><small>EP. 0{i+1}</small></div><section><span>王的朋友圈 · {video.date}</span><h2>{video.title}</h2><p>#{video.description}</p><b>抖音观看 <Arrow diagonal/></b></section></a>)}</div></section></> }

function Services() { const items=["线下实体增长诊断","短视频内容系统","AI内容提效工作流","个人IP一对一咨询"]; return <><PageHero index="05" label="SERVICES" title="把经验，整理成可以一起完成的路径。" intro="课程与陪跑服务正在准备中，第一阶段不提供在线支付。"/><section className="section-pad"><div className="wide service-grid"><div className="service-intro"><span className="eyebrow">COMING SOON</span><h2>课程与陪跑<br/>正在整理中。</h2><p>后续这里会更新线下课程、短视频实操训练、AI增长陪跑和一对一咨询服务。</p><Link to="/contact" className="button primary">提前交流 <Arrow/></Link></div><div className="service-list">{items.map((x,i)=><div key={x}><span>0{i+1}</span><h3>{x}</h3><small>IN PREPARATION</small></div>)}</div></div></section></> }

function Contact() { return <><PageHero index="06" label="CONTACT" title="有具体问题，欢迎来聊。" intro={contact.intro}/><section className="section-pad"><div className="wide contact-grid"><div className="contact-list">{contact.items.map((item,i)=><div key={item.label}><span>0{i+1} / {item.label}</span><b>{item.value}</b></div>)}</div><div className="contact-note"><span className="eyebrow">ADD WECHAT</span><h2>添加微信时，<br/>简单说说你的情况。</h2><ol>{contact.wechatPrompts.map((x,i)=><li key={x}><span>{i+1}</span>{x}</li>)}</ol></div></div></section></> }

function NotFound() { return <section className="not-found"><span>404</span><h1>这页还在路上</h1><Link className="button primary" to="/">返回首页</Link></section> }

export default function App() { return <Shell><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/articles" element={<Articles/>}/><Route path="/articles/:slug" element={<ArticleDetail/>}/><Route path="/cases" element={<Cases/>}/><Route path="/services" element={<Services/>}/><Route path="/videos" element={<Videos/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></Shell> }
