import PageHero from "@/components/PageHero";
import about from "@/data/about.json";
export const metadata = { title: "关于我" };
export default function About() { return <>
  <PageHero label="ABOUT ME" title={about.headline} description={about.summary} color="bg-purple-200"/>
  <section className="container-site grid gap-8 pb-24 lg:grid-cols-[.75fr_1.25fr]">
    <div className="brutal-card h-fit bg-purple-200 p-7"><div className="grid aspect-square place-items-center overflow-hidden rounded-2xl border-[3px] border-black bg-white/60 text-center"><img src="/images/wang-miao-cartoon.png" alt="王淼卡通头像" className="h-full w-full object-cover"/></div><p className="mt-4 text-center font-black">{about.name} / {about.nameEn}</p><p className="mt-6 text-sm font-bold leading-7">{about.focus}</p></div>
    <div className="space-y-7"><article className="brutal-card p-7 sm:p-9"><h2 className="text-2xl font-black">我服务谁？</h2><p className="mt-4 leading-8 text-neutral-600">{about.audience}</p></article>
      <article className="brutal-card bg-yellow-100 p-7 sm:p-9"><h2 className="text-2xl font-black">我的工作方法</h2><div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">{about.workflow.map((x,i)=><div key={x} className="rounded-xl border-2 border-black bg-white p-3 text-center text-sm font-black"><span className="mr-2 text-neutral-400">{i+1}.</span>{x}</div>)}</div></article>
      <blockquote className="rounded-3xl border-[3px] border-black bg-black p-8 text-2xl font-black leading-relaxed text-white shadow-[7px_7px_0_#fde047]">“{about.belief}<br/><span className="text-yellow-300">{about.beliefHighlight}</span>”</blockquote>
    </div>
  </section>
  </>; }
