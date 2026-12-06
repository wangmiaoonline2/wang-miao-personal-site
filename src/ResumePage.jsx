import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const resumeCards = [
  {
    no: "01", title: "求职意向与基本信息", en: "INTENTION & PROFILE", tone: "yellow",
    items: [
      "徐世杰",
      "求职意向：线上运营｜新媒体运营｜短视频运营",
      "电话：15798381086    邮箱：1406809189@qq.com",
      "大连｜随时到岗｜接受出差、驻场、周末直播及节假日活动",
      "基本信息：男，2000年5月，中共党员，汉族，籍贯朝阳；C1驾驶证。",
      "关键词：短视频运营  直播运营  本地生活  文旅酒店  团购转化  AI内容  数据复盘",
    ],
  },
  {
    no: "02", title: "核心优势", en: "CORE STRENGTHS", tone: "green",
    items: [
      "[40%] 全链路运营：独立完成账号定位、内容策划、脚本、拍摄、剪辑、发布、团购上架、直播间搭建、投流与数据复盘，以销售额、GMV和到店消费为结果指标。",
      "[30%] 项目操盘：覆盖景区、酒店度假区、餐饮、本地生活、直播电商和中医馆推广，能够协调主播、拍摄、剪辑、投流及客服等岗位推进项目落地。",
      "[30%] 结果导向：景区单月销售额300万元、春节活动GMV 100万元、中医馆团队单月到店消费客户3000人，具备较强数据意识和转化意识。",
    ],
  },
  {
    no: "03", title: "项目经历", en: "PROJECT EXPERIENCE", tone: "red",
    items: [
      "鼎龙湾国际海洋度假区（含德萨斯水世界）    运营策划｜项目合作    2023—2024",
      "项目职责：负责景区线上运营策划、活动传播、内容组织、团购销售及项目协同。",
      "业务结果：2023年跨年活动单日销售额80万元；2024年春节活动GMV 100万元；德萨斯水世界2024年4月至10月线上运营单月销售额300万元。",
      "中医馆短视频推广    运镜策划｜项目合作    2026.01—2026.05",
      "项目职责：负责运镜策划、真人出镜与AI数字人营销内容协同，日均发布5条短视频；负责文案脚本、发布审核和数据复盘。",
      "业务结果：团队单月到店消费客户3000人，个人单月转化到店消费客户1000人以上；项目单月销售额50万元。",
      "深圳东部华侨城春节活动    线上运营｜项目合作    2025",
      "业务结果：负责春节活动线上团购运营及销售转化，带领项目团队完成单月团购GMV 100万元。",
    ],
  },
  {
    no: "04", title: "其他项目经历", en: "OTHER PROJECT EXPERIENCE", tone: "blue",
    items: [
      "马安竹海度假区    线上推广运营    项目合作",
      "业务结果：负责度假区线上推广、门票销售转化及内容运营，单月门票销售额80万元。",
      "直播电商、餐饮及酒店度假区项目    直播运营／本地生活运营｜项目合作    2025",
      "业务结果：直播电商单主播单月GMV 50万元；羊汤馆与中餐馆开业预售40万元；负责餐厅、酒吧、酒店及度假区团购上架、直播和短视频运营。",
      "AI漫剧项目    抽卡师、角色设计、导演｜业余合作    2026.09起",
      "项目内容：《抱玉阶，穿成权臣表哥的美貌炮灰表妹》负责抽卡出图和角色设计；《我的合租室友不是人》担任导演。",
    ],
  },
  {
    no: "05", title: "专业技能", en: "PROFESSIONAL SKILLS", tone: "white",
    items: [
      "平台工具：抖音、视频号、美团；剪映、Adobe Premiere Pro（PR）、Adobe After Effects（AE）。",
      "运营能力：账号定位、内容策划、脚本、拍摄剪辑、直播运营、团购上架、投流、数据复盘、项目协同。",
      "内容能力：真人出镜、AI数字人营销、AI生图、AI生视频、AI动画、AI漫剧制作。",
      "工作特征：审美好、数据意识强、能独立操盘；接受出差、驻场、周末直播及节假日活动。",
    ],
  },
  {
    no: "06", title: "教育信息", en: "EDUCATION", tone: "yellow",
    items: ["学历／专业：本科，自动化专业，2022年毕业。"],
  },
];

export default function ResumePage() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    document.body.classList.add("resume-open");
    return () => document.body.classList.remove("resume-open");
  }, []);

  return (
    <div className="resume-page">
      <header className="resume-topbar">
        <Link to="/" className="resume-brand">徐世杰 <small>PERSONAL ARCHIVE</small></Link>
        <div className="resume-top-actions"><span>线上运营 · 新媒体运营 · 短视频运营</span><Link to="/site" className="resume-site-link">个人网站 ↗</Link></div>
      </header>
      <section className="resume-hero">
        <div className="resume-watermark">ARCHIVE</div>
        <div className="resume-decoration resume-decoration-left"><b>01</b><span>全链路运营</span><small>OPERATIONS</small></div>
        <div className="resume-decoration resume-decoration-right"><b>02</b><span>AI内容实践</span><small>AI CONTENT</small></div>
        <div className="resume-character-card"><img src="/images/xushijie-chibi.png" alt="徐世杰Q版卡通形象" /><div><b>徐世杰</b><small>ONLINE OPERATION · AI CONTENT</small></div></div>
        <div className="resume-title-card"><strong>个人简历</strong><small>PERSONAL RESUME · CLICK TO EXPLORE</small></div>
        <div className="resume-profile-strip"><span>大连</span><i>·</i><span>随时到岗</span><i>·</i><span>接受出差与驻场</span><i>·</i><span>中共党员</span><i>·</i><span>C1驾驶证</span></div>
      </section>
      <section className="resume-card-grid">{resumeCards.map((card) => <button className={`resume-ticket ${card.tone}`} key={card.no} onClick={() => setActive(card)}><b>{card.no}</b><strong>{card.title}</strong><small>{card.en}</small><em>查看详情 ↗</em></button>)}</section>
      <footer className="resume-footer"><span>IDEAS INTO PRACTICE</span><span>徐世杰 · 持续记录 · 持续迭代</span></footer>
      {active && <div className="resume-modal-backdrop" onClick={() => setActive(null)}><section className={`resume-modal ${active.tone}`} onClick={(event) => event.stopPropagation()}><div className="resume-modal-head"><div><b>{active.no}</b><div><h2>{active.title}</h2><small>{active.en}</small></div></div><button aria-label="关闭详情" onClick={() => setActive(null)}>×</button></div><div className="resume-modal-body"><ul>{active.items.map((item) => <li key={item}>{item}</li>)}</ul><p>徐世杰 · PERSONAL ARCHIVE</p></div></section></div>}
    </div>
  );
}
