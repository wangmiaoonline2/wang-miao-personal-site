import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const platforms = [
  ["B站", "#00a1d6", "12,863", "+116"], ["抖音", "#16161a", "9,426", "+238"], ["小红书", "#ff2442", "19,475", "+256"],
  ["视频号", "#fa9d3b", "4,601", "+49"], ["YouTube", "#ff0033", "325", "+3"], ["X", "#16161a", "6,042", "+66"], ["课程站", "#5e5ce6", "3,433", "+68"],
];

const episodes = [
  { id: "第 02 期", title: "搭建公司账号运营工作台", date: "2026-12-08 18:00", state: "计划中", color: "blue", views: "—", note: "文案和封面待审核" },
  { id: "第 01 期", title: "公司账号为什么要做内容资产", date: "2026-12-05 18:00", state: "已发布", color: "green", views: "8,426", note: "7 个平台已完成" },
  { id: "预告", title: "短视频选题与脚本拆解", date: "2026-12-12 18:00", state: "待准备", color: "orange", views: "—", note: "等待素材进入档案" },
];

const tabs = [["board", "大屏"], ["traffic", "流量"], ["calendar", "日历"], ["convert", "转化"], ["archive", "档案"], ["script", "视频脚本工作台"], ["system", "系统"]];

function Status({ children, tone = "ok" }) { return <span className={`mt-status ${tone}`}><i />{children}</span>; }

function MetricChart() {
  const bars = [42, 58, 37, 71, 52, 86, 64, 94, 72, 81, 100, 89, 110, 96, 126, 112, 138, 119, 147, 132];
  return <div className="mt-chart"><div className="mt-chart-y"><span>150</span><span>100</span><span>50</span><span>0</span></div><div className="mt-bars">{bars.map((height, i) => <i key={i} style={{ height: `${height / 1.5}%` }} />)}</div><div className="mt-chart-x"><span>11/18</span><span>11/24</span><span>11/30</span><span>12/06</span></div></div>;
}

function Board({ setTab }) {
  const current = episodes[0];
  return <>
    <div className="mt-hero-grid">
      <section className="mt-panel mt-latest"><div className="mt-panel-top"><span className="mt-label">最新一期</span><Status tone="blue">计划发布 · 明天 18:00</Status></div><div className="mt-episode-layout"><div className="mt-cover"><b>第 02 期</b><strong>公司账号<br />运营工作台</strong><small>搭建内容资产 · 让运营可复用</small></div><div className="mt-episode-info"><h2>{current.title}</h2><p>{current.date} · {current.note}</p><div className="mt-platform-pills">{platforms.slice(0, 6).map(([name, color]) => <span key={name}><i style={{ background: color }} />{name}<b>待发布</b></span>)}</div><div className="mt-episode-foot"><Status tone="orange">0/7 平台待分发</Status><span>发布前检查：脚本、封面、文案</span></div></div></div></section>
      <section className="mt-panel mt-fans"><div className="mt-panel-top"><h3>粉丝</h3><span>七个平台合计</span></div><strong className="mt-big-number">56,765</strong><div className="mt-stat-row"><span>今日 <b>+238</b></span><span>近 7 天 <b>+731</b></span><span>近 30 天 <b>+3,426</b></span></div><MetricChart /></section>
      <section className="mt-panel mt-insights"><div className="mt-panel-top"><h3>数据分析</h3><span>按规则自动计算</span></div>{[["涨粉", "近 7 天涨粉最多的是小红书 +256。", "green"], ["发布日", "第 01 期发布当天，七个平台共完成 7/7 分发。", "blue"], ["播放", "当前播放主要来自抖音和小红书，适合继续复用选题。", "purple"], ["互动", "小红书互动率最高，下一期优先测试同类封面。", "orange"]].map(([label, text, tone]) => <div className="mt-insight" key={label}><b className={tone}>{label}</b><span>{text}</span></div>)}</section>
    </div>
    <div className="mt-platform-grid">{platforms.map(([name, color, followers, gain]) => <article className="mt-platform-card" key={name}><div><i className="mt-platform-logo" style={{ background: color }}>{name.slice(0, 1)}</i><b>{name}</b><small>粉丝</small></div><strong>{followers}</strong><span>近 7 天 <em>{gain}</em></span><div className="mt-mini-line" style={{ borderColor: color }} /></article>)}</div>
    <section className="mt-bottom-strip"><b>内容运营 · 近 7 天</b><span>已发布 <strong>1</strong></span><span>待发布 <strong>1</strong></span><span>待准备 <strong>1</strong></span><button onClick={() => setTab("calendar")}>打开分发日历 →</button></section>
  </>;
}

function Traffic() { return <div className="mt-page-grid"><section className="mt-panel mt-wide-panel"><div className="mt-panel-top"><div><span className="mt-label">流量总览</span><h2>内容发布之后，数据每天回来。</h2></div><select defaultValue="7"><option value="7">近 7 天</option><option value="30">近 30 天</option></select></div><MetricChart /><div className="mt-data-table">{platforms.slice(0, 5).map(([name, color, followers, gain]) => <div key={name}><span><i className="mt-platform-logo" style={{ background: color }}>{name.slice(0, 1)}</i>{name}</span><b>{followers}</b><em>{gain}</em><small>播放与互动持续采集</small></div>)}</div></section><section className="mt-panel"><span className="mt-label">账号采集</span><h2>已接入平台</h2><p className="mt-muted">当前展示演示数据。后续接入真实账号后，数据会从平台创作者后台同步。</p>{platforms.map(([name, color]) => <div className="mt-check-row" key={name}><i style={{ background: color }}>{name.slice(0, 1)}</i><span>{name}</span><Status>待连接</Status></div>)}</section></div>; }

function Calendar() { return <div className="mt-page-grid"><section className="mt-panel mt-wide-panel"><div className="mt-panel-top"><div><span className="mt-label">分发计划</span><h2>12 月内容日历</h2></div><button className="mt-outline-button">+ 新建一期</button></div><div className="mt-calendar-head">{["一", "二", "三", "四", "五", "六", "日"].map(x => <b key={x}>周{x}</b>)}</div><div className="mt-calendar-grid">{Array.from({ length: 35 }, (_, i) => { const day = i - 3; const active = day === 8 || day === 12 || day === 5; return <div className={active ? "active" : ""} key={i}><small>{day > 0 && day < 32 ? day : ""}</small>{day === 5 && <span>第 01 期<br />已发布</span>}{day === 8 && <span>第 02 期<br />待审核</span>}{day === 12 && <span>选题会<br />待准备</span>}</div>; })}</div></section><section className="mt-panel"><span className="mt-label">计划状态</span><h2>下一步做什么</h2>{episodes.map(item => <div className="mt-plan-row" key={item.id}><b>{item.id}</b><span>{item.title}</span><small>{item.date.slice(5, 16)}</small><Status tone={item.color}>{item.state}</Status></div>)}</section></div>; }

function Convert() { return <div className="mt-page-grid"><section className="mt-panel mt-wide-panel"><span className="mt-label">转化漏斗</span><h2>从播放到有效结果</h2><div className="mt-funnel">{[["全平台播放", "28,426", 100, "#7b5cff"], ["主页访问", "3,842", 66, "#4e8dff"], ["私信 / 加微", "628", 39, "#21a974"], ["有效线索", "126", 23, "#f0a326"], ["成交 / 到店", "32", 12, "#e84a35"]].map(([label, value, width, color]) => <div key={label}><span>{label}</span><b style={{ width: `${width}%`, background: color }}>{value}</b></div>)}</div></section><section className="mt-panel"><span className="mt-label">本周复盘</span><h2>值得继续测试</h2><ul className="mt-notes"><li>把“公司账号运营工作台”拆成连续内容。</li><li>优先复用小红书互动率高的封面结构。</li><li>每期发布后第 1、3、7 天记录数据。</li></ul></section></div>; }

function Archive() { return <section className="mt-panel mt-archive-panel"><div className="mt-panel-top"><div><span className="mt-label">内容档案</span><h2>每一期都留下过程</h2></div><button className="mt-outline-button">+ 新建档案</button></div><div className="mt-archive-list">{episodes.map((item) => <article key={item.id}><div className={`mt-archive-cover ${item.color}`}><b>{item.id}</b><strong>{item.title}</strong></div><div><span className="mt-label">{item.state}</span><h3>{item.title}</h3><p>{item.date} · {item.note}</p><div className="mt-tag-list"><span>脚本</span><span>封面</span><span>平台文案</span><span>数据复盘</span></div></div><button>查看详情 ↗</button></article>)}</div></section>; }

function System() { return <div className="mt-page-grid"><section className="mt-panel mt-wide-panel"><span className="mt-label">系统状态</span><h2>工作台运行配置</h2><div className="mt-system-grid"><Status>演示工作台在线</Status><Status>数据本地保存</Status><Status tone="orange">真实账号待接入</Status><Status tone="blue">发布助手待连接</Status></div><div className="mt-config-row"><span>工作台名称</span><b>公司账号运营工作台</b><button>编辑</button></div><div className="mt-config-row"><span>数据模式</span><b>演示数据 / 静态展示</b><button>切换</button></div><div className="mt-config-row"><span>平台范围</span><b>抖音、B站、小红书、视频号、YouTube、X</b><button>管理</button></div></section><section className="mt-panel"><span className="mt-label">使用说明</span><h2>下一阶段</h2><p className="mt-muted">工作台已经搭好页面结构。接入真实发布和数据采集，需要在服务器或本地电脑运行麦田服务，并连接你登录好的创作者后台。</p><div className="mt-help">① 连接账号<br />② 导入一期内容<br />③ 安排分发计划<br />④ 发布后自动复盘</div></section></div>; }

function ScriptWorkbench() {
  const [template, setTemplate] = useState("口播短视频");
  const [topic, setTopic] = useState("公司账号为什么要做内容资产");
  const [requirements, setRequirements] = useState("面向本地企业负责人，语气真实、具体、有案例，控制在 60 秒以内。");
  const [copied, setCopied] = useState(false);
  const prompt = `请帮我制作一条${template}。\n\n主题：${topic}\n\n具体要求：${requirements}\n\n请输出：视频标题、3秒开头、完整口播稿、镜头建议、字幕重点、结尾行动引导。`;
  const copyPrompt = async () => { await navigator.clipboard?.writeText(prompt); setCopied(true); setTimeout(() => setCopied(false), 1800); };
  return <div className="mt-script-page"><section className="mt-panel mt-script-editor"><div className="mt-panel-top"><div><span className="mt-label">SCRIPT STUDIO</span><h2>视频脚本工作台</h2></div><Status tone="blue">可连接 ChatGPT</Status></div><div className="mt-script-form"><label>脚本类型<select value={template} onChange={(e) => setTemplate(e.target.value)}><option>口播短视频</option><option>剧情短视频</option><option>知识分享</option><option>直播预热视频</option><option>企业账号系列内容</option></select></label><label>视频主题<input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="输入你要讲的主题" /></label><label>创作要求<textarea value={requirements} onChange={(e) => setRequirements(e.target.value)} rows="5" /></label></div><div className="mt-script-actions"><button className="mt-outline-button" onClick={copyPrompt}>{copied ? "已复制提示词 ✓" : "复制给 GPT"}</button><a className="mt-gpt-button" href="https://chatgpt.com/" target="_blank" rel="noreferrer">打开 ChatGPT ↗</a></div></section><section className="mt-panel mt-prompt-preview"><span className="mt-label">PROMPT PREVIEW</span><h2>发送给 GPT 的工作指令</h2><pre>{prompt}</pre><p className="mt-muted">当前为安全连接方式：网站生成完整任务指令，由你在 ChatGPT 中确认并继续工作，不在网页中保存账号密码或对话内容。</p></section></div>;
}

export default function DouyinWorkbench() {
  const [tab, setTab] = useState("board");
  const Page = useMemo(() => ({ board: Board, traffic: Traffic, calendar: Calendar, convert: Convert, archive: Archive, script: ScriptWorkbench, system: System }[tab] || Board), [tab]);
  const goBack = () => { if (window.history.length > 1) window.history.back(); else window.location.href = "/"; };
  return <div className="maitian-workbench"><div className="mt-bgfx"><i /><i /><i /></div><header className="mt-topbar"><button className="mt-back" onClick={goBack}>← 返回上一层</button><Link to="/" className="mt-logo">麦<span>田</span></Link><small>公司账号运营工作台</small><nav>{tabs.map(([id, label]) => <button className={tab === id ? "on" : ""} key={id} onClick={() => setTab(id)}>{label}</button>)}</nav><div className="mt-lights"><Status>工作台在线</Status><Status>本地演示数据</Status><span className="mt-clock">12/07 周一<br /><b>09:26</b></span></div><Link className="mt-exit" to="/">退出工作台</Link></header><main className="mt-main"><div className="mt-page-heading"><div><span className="mt-label">{tabs.find(([id]) => id === tab)?.[1] || "大屏"}</span><h1>{tab === "board" ? "内容与账号监控" : tab === "traffic" ? "流量数据" : tab === "calendar" ? "分发日历" : tab === "convert" ? "内容转化" : tab === "archive" ? "内容档案" : tab === "script" ? "视频脚本工作台" : "系统设置"}</h1></div><span className="mt-demo-note">演示版 · 后续可接入真实数据</span></div><Page setTab={setTab} /></main></div>;
}
