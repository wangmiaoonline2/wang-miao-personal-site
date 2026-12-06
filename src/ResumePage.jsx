import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const resumeCards = [
  { no: "01", title: "个人定位", en: "PERSONAL POSITIONING", tone: "yellow", items: ["徐世杰", "线上运营｜新媒体运营｜短视频运营", "短视频运营、直播运营、本地生活、文旅酒店、团购转化、AI内容、数据复盘"] },
  { no: "02", title: "核心优势", en: "CORE STRENGTHS", tone: "green", items: ["全链路运营：账号定位、内容策划、脚本、拍摄、剪辑、发布、团购上架、直播间搭建、投流与数据复盘", "项目操盘：景区、酒店度假区、餐饮、本地生活、直播电商和中医馆推广", "景区单月销售额300万元，春节活动GMV 100万元，中医馆团队单月到店消费客户3000人"] },
  { no: "03", title: "项目经历", en: "PROJECT EXPERIENCE", tone: "red", items: ["鼎龙湾国际海洋度假区｜运营策划｜2023—2024", "2024年4月至10月线上运营单月销售额300万元；2024年春节活动GMV 100万元", "中医馆短视频推广｜2026.01—2026.05：个人单月转化到店消费客户1000人以上，项目单月销售额50万元", "深圳东部华侨城春节活动｜2025：带领项目团队完成单月团购GMV 100万元"] },
  { no: "04", title: "其他项目", en: "OTHER PROJECTS", tone: "blue", items: ["马安竹海度假区：线上推广、门票销售转化及内容运营，单月门票销售额80万元", "直播电商、餐饮及酒店度假区：单主播单月GMV 50万元，餐饮开业预售40万元", "AI漫剧项目：抽卡师、角色设计、导演；参与《抱玉阶》和《我的合租室友不是人》"] },
  { no: "05", title: "专业技能", en: "PROFESSIONAL SKILLS", tone: "white", items: ["平台工具：抖音、视频号、美团、剪映、Adobe Premiere Pro（PR）、Adobe After Effects（AE）", "运营能力：账号定位、内容策划、脚本、拍摄剪辑、直播运营、团购上架、投流、数据复盘、项目协同", "内容能力：真人出镜、AI数字人营销、AI生图、AI生视频、AI动画、AI漫剧制作"] },
  { no: "06", title: "联系与到岗", en: "CONTACT & AVAILABILITY", tone: "yellow", items: ["电话：15798381086", "邮箱：1406809189@qq.com", "大连｜随时到岗｜接受出差、驻场、周末直播及节假日活动", "本科，自动化专业，2022年毕业；C1驾驶证"] },
];

export default function ResumePage() {
  const [active, setActive] = useState(null);
  useEffect(() => { document.body.classList.add("resume-open"); return () => document.body.classList.remove("resume-open"); }, []);
  return <div className="resume-page">
    <header className="resume-topbar"><Link to="/" className="resume-brand">徐世杰 <small>PERSONAL ARCHIVE</small></Link><div className="resume-top-actions"><span>线上运营 · AI内容实践</span><Link to="/" className="resume-site-link">个人网站 ↗</Link></div></header>
    <section className="resume-hero">
      <div className="resume-watermark">ARCHIVE</div>
      <div className="resume-decoration resume-decoration-left"><b>01</b><span>记录真实实践</span><small>REAL PRACTICE</small></div>
      <div className="resume-decoration resume-decoration-right"><b>02</b><span>持续输出内容</span><small>CONTENT SYSTEM</small></div>
      <div className="resume-character-card"><img src="/images/xushijie-chibi.png" alt="徐世杰Q版卡通形象"/><div><b>徐世杰</b><small>ONLINE OPERATION · AI CONTENT</small></div></div>
      <div className="resume-title-card"><strong>个人档案馆</strong><small>PERSONAL ARCHIVE · CLICK TO EXPLORE</small></div>
    </section>
    <section className="resume-card-grid">{resumeCards.map(card => <button className={`resume-ticket ${card.tone}`} key={card.no} onClick={() => setActive(card)}><b>{card.no}</b><strong>{card.title}</strong><small>{card.en}</small><em>查看详情 ↗</em></button>)}</section>
    <footer className="resume-footer"><span>IDEAS INTO PRACTICE</span><span>徐世杰 · 持续记录 · 持续迭代</span></footer>
    {active && <div className="resume-modal-backdrop" onClick={() => setActive(null)}><section className={`resume-modal ${active.tone}`} onClick={event => event.stopPropagation()}><div className="resume-modal-head"><div><b>{active.no}</b><div><h2>{active.title}</h2><small>{active.en}</small></div></div><button aria-label="关闭详情" onClick={() => setActive(null)}>×</button></div><div className="resume-modal-body"><ul>{active.items.map(item => <li key={item}>{item}</li>)}</ul><p>徐世杰 · PERSONAL ARCHIVE</p></div></section></div>}
  </div>;
}
