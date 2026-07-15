import PageHero from "@/components/PageHero";
import contact from "@/data/contact.json";

export const metadata = { title: "联系我" };

const cardColors = {
  "bg-yellow-200": "#fef08a",
  "bg-purple-200": "#e9d5ff",
  "bg-green-200": "#bbf7d0",
  "bg-white": "#ffffff",
};

export default function Contact() {
  return <>
    <PageHero label="CONTACT" title="有具体问题，欢迎来聊。" description={contact.intro} color="bg-green-200" />
    <section className="container-site grid gap-8 pb-24 lg:grid-cols-2">
      <div className="grid gap-4">
        {contact.items.map(({ label, value, color }) =>
          <div key={label} className="brutal-card flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center" style={{ backgroundColor: cardColors[color] || "#fff" }}>
            <span className="text-sm font-black text-neutral-500">{label}</span>
            <span className="break-all text-lg font-black">{value}</span>
          </div>
        )}
      </div>
      <div className="brutal-card p-7 text-white sm:p-9" style={{ backgroundColor: "#000" }}>
        <span className="eyebrow bg-yellow-300 text-black">添加微信时</span>
        <h2 className="mt-6 text-2xl font-black">简单说说你的情况</h2>
        <p className="mt-3 text-sm leading-6 text-neutral-400">这些信息能帮助我更快理解你的问题。</p>
        <ol className="mt-7 space-y-4">
          {contact.wechatPrompts.map((item, index) =>
            <li key={item} className="flex items-center gap-4 rounded-2xl border-2 border-neutral-600 p-4 font-bold">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-yellow-300 text-sm font-black text-black">{index + 1}</span>
              <span>{item}</span>
            </li>
          )}
        </ol>
      </div>
    </section>
  </>;
}
