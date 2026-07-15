import Link from "next/link";
import articles from "@/data/articles.json";
import videos from "@/data/videos.json";

function MarkerTitle({ children, color = "pink" }) {
  const shadow = color === "blue" ? "shadow-[3px_3px_0_#4f7cff]" : "shadow-[3px_3px_0_#e36ba8]";
  return <span className={`inline-block border-2 border-black bg-white px-2 py-0.5 text-4xl font-black leading-none tracking-[-.05em] ${shadow}`}>{children}</span>;
}

function SectionTop({ title, href, linkText, color, description }) {
  return <div className="mb-9 flex flex-wrap items-end justify-between gap-4"><MarkerTitle color={color}>{title}</MarkerTitle>{description && <p className="mb-1 flex-1 text-center text-sm font-black tracking-wide text-neutral-600 max-sm:order-3 max-sm:basis-full max-sm:text-left">{description}</p>}<Link href={href} className="mb-1 text-xs font-black hover:underline">{linkText} →</Link></div>;
}

export default function Home() {
  return <>
    <section className="mx-auto grid min-h-[475px] w-[min(940px,calc(100%-32px))] items-center gap-10 pb-14 pt-12 md:grid-cols-[1.25fr_.75fr] md:pt-9">
      <div>
        <h1 className="text-[clamp(38px,4.5vw,54px)] font-black leading-[1.02] tracking-[-.065em]">
          我是<br/>
          <span className="inline-block rotate-[-1deg] border-2 border-black bg-[#e36ba8] px-2 shadow-[3px_3px_0_#151515]">王淼</span>，<br/>
          <span className="whitespace-nowrap tracking-[-.045em]">a growth operator</span><br/>
          <span className="whitespace-nowrap">在广东漂泊三年，</span><br/>
          <span className="inline-block rotate-[1deg] bg-[#5f88ff] px-2 text-white shadow-[3px_3px_0_#151515]">回到家乡</span>
        </h1>
        <p className="mt-6 max-w-[520px] text-[12px] font-medium leading-[1.65] text-neutral-600">线下实体增长｜个人IP搭建｜AI内容提效<br/>记录真实实践，分享短视频、账号定位与增长转化的方法。</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/about" aria-label="跳转到关于我页面" className="inline-flex items-center gap-2 rounded-lg border-2 border-black bg-black px-5 py-3 text-xs font-black text-white shadow-[3px_3px_0_#777] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"><span aria-hidden="true">♙</span> 了解更多关于我 <span aria-hidden="true">→</span></Link>
          <Link href="/articles" className="inline-flex items-center rounded-lg border-2 border-black bg-white px-5 py-3 text-xs font-black shadow-[3px_3px_0_#151515] transition hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">查看文章</Link>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[310px]">
        <div className="aspect-[1.05] overflow-hidden rounded-[28px] border-2 border-black bg-[#fffdf4] shadow-[6px_6px_0_#151515]">
          <img src="/images/wang-miao-cartoon.png" alt="王淼卡通头像" className="h-full w-full object-cover object-center"/>
        </div>
      </div>
    </section>

    <section className="mx-auto w-[min(940px,calc(100%-32px))] py-24">
      <div className="mb-10 text-center"><h2 className="text-4xl font-black tracking-[-.04em] sm:text-5xl">我正在做的 <span className="inline-block rotate-[-2deg] border-2 border-black bg-[#e36ba8] px-2">三件事</span></h2><p className="mx-auto mt-4 max-w-xl text-xs leading-5 text-neutral-500">围绕定位、内容与效率，把真实业务中的经验沉淀为可复用的方法。</p></div>
      <div className="grid gap-5 md:grid-cols-3">
        {[
          ["01", "线下实体增长", "关注线下门店、教培机构和本地商家的线上获客，让短视频、搜索流量与私域真正落地。", "#5f88ff"],
          ["02", "个人IP搭建", "帮助老师、校长和创业者找到表达定位，把专业能力变成可持续输出的内容资产。", "#e36ba8"],
          ["03", "AI内容提效", "用AI辅助选题、脚本、文章和运营复盘，让内容生产更快、更稳定。", "#f4d35e"],
        ].map(([no,title,text,color]) => <article key={no} className="min-h-[220px] rounded-[24px] border-2 border-black bg-white p-6 shadow-[5px_5px_0_#151515]"><div className="grid h-11 w-11 place-items-center rounded-xl border-2 border-black text-sm font-black" style={{backgroundColor: color}}>{no}</div><h3 className="mt-7 text-xl font-black">{title}</h3><p className="mt-3 text-xs leading-6 text-neutral-600">{text}</p></article>)}
      </div>
    </section>

    <section className="mx-auto w-[min(940px,calc(100%-32px))] py-20">
      <SectionTop title="Articles" href="/articles" linkText="浏览全部文章" />
      <div className="grid gap-6 md:grid-cols-3">{articles.map((a,i)=><Link href={a.externalUrl || `/articles/${a.slug}`} target={a.externalUrl ? "_blank" : undefined} rel={a.externalUrl ? "noopener noreferrer" : undefined} key={a.slug} className="group overflow-hidden rounded-[24px] border-2 border-black bg-white shadow-[5px_5px_0_#151515] transition hover:-translate-y-1">
        <div className="relative aspect-[2.65/1] overflow-hidden border-b-2 border-black bg-neutral-200"><img src={a.cover} alt={`${a.title}封面`} className="h-full w-full object-cover"/><span className="absolute left-3 top-3 rounded border border-black bg-white px-2 py-1 text-[8px] font-black">{a.category}</span><span className="absolute bottom-2 right-3 text-3xl font-black text-white/90 drop-shadow-[2px_2px_0_#151515]">0{i+1}</span></div>
        <div className="p-5"><div className="flex items-center gap-2 text-[9px] font-bold text-neutral-500"><span className="bg-[#e36ba8] px-1 text-black">公众号文章 ↗</span><span>{a.date}</span></div><h3 className="mt-3 text-base font-black leading-snug group-hover:text-[#315fe8]">{a.title}</h3><p className="mt-2 line-clamp-2 text-[10px] leading-5 text-neutral-500">{a.excerpt}</p></div>
      </Link>)}</div>
    </section>

    <section className="mx-auto w-[min(940px,calc(100%-32px))] py-20">
      <SectionTop title="Cases" href="/cases" linkText="查看实战案例" color="blue" />
      <Link href="/cases" className="grid min-h-[190px] place-items-center rounded-[24px] border-2 border-black bg-white text-center shadow-[5px_5px_0_#151515] transition hover:-translate-y-1"><div><span className="text-4xl font-black text-neutral-300">＋</span><h3 className="mt-2 text-xl font-black">待上传</h3><p className="mt-2 text-[10px] text-neutral-400">真实案例整理中</p></div></Link>
    </section>

    <section className="mx-auto w-[min(940px,calc(100%-32px))] py-20">
      <SectionTop title="Videos" href="/videos" linkText="观看全部视频" color="blue" description="欢迎宿主体验地球online" />
      <div className="grid gap-6 md:grid-cols-3">{videos.map((v,i)=><Link href={v.externalUrl} target="_blank" rel="noopener noreferrer" key={v.title} className="group overflow-hidden rounded-[24px] border-2 border-black bg-white shadow-[5px_5px_0_#151515] transition hover:-translate-y-1"><div className={`relative grid aspect-video place-items-center overflow-hidden border-b-2 border-black ${v.color}`}><img src={v.cover} alt={`${v.title}视频封面`} className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"/><span className="absolute inset-0 bg-black/10"></span><span className="absolute left-3 top-3 rounded bg-[#e36ba8] px-2 py-1 text-[8px] font-black text-white">抖音视频</span><span className="relative grid h-12 w-12 place-items-center rounded-full border-2 border-black bg-white/95 text-lg shadow-[2px_2px_0_#151515] transition group-hover:scale-105">▶</span><span className="absolute bottom-2 right-3 bg-black px-1.5 py-0.5 text-[8px] font-bold text-white">{v.date}</span></div><div className="p-5"><h3 className="text-sm font-black leading-snug group-hover:text-[#315fe8]">{v.title}</h3><div className="mt-2 text-[10px] text-neutral-500">#{v.description}</div><div className="mt-4 border-t border-dashed border-neutral-300 pt-3 text-[9px] font-bold text-neutral-400">点击前往抖音观看 ↗</div></div></Link>)}</div>
    </section>

    <section className="mx-auto grid w-[min(940px,calc(100%-32px))] gap-6 py-20 md:grid-cols-2">
      <div className="rounded-[24px] border-2 border-black bg-[#f4d35e] p-8 shadow-[5px_5px_0_#151515]"><span className="text-[10px] font-black tracking-widest">COURSE & COACHING</span><h2 className="mt-4 text-3xl font-black">课程陪跑<br/>Coming Soon</h2><p className="mt-4 text-xs leading-6">线下课程、短视频实操训练、AI增长陪跑和一对一咨询服务正在整理中。</p><Link href="/services" className="mt-6 inline-block text-xs font-black underline underline-offset-4">查看预告 →</Link></div>
      <div className="rounded-[24px] border-2 border-black bg-black p-8 text-white shadow-[5px_5px_0_#e36ba8]"><span className="text-[10px] font-black tracking-widest text-[#e36ba8]">LET&apos;S TALK</span><h2 className="mt-4 text-3xl font-black">有具体问题，<br/>欢迎来聊。</h2><p className="mt-4 text-xs leading-6 text-neutral-400">线下实体、教培机构、个人IP或AI内容提效，都欢迎交流。</p><Link href="/contact" className="mt-6 inline-block rounded-lg border border-white px-4 py-2 text-xs font-black">联系我 →</Link></div>
    </section>
  </>;
}
