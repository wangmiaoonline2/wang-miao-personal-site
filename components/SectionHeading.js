import Link from "next/link";
export default function SectionHeading({ label, title, href, linkText = "查看全部 →" }) {
  return <div className="mb-8 flex items-end justify-between gap-4"><div><span className="eyebrow">{label}</span><h2 className="section-title mt-4">{title}</h2></div>{href && <Link href={href} className="hidden text-sm font-black underline decoration-2 underline-offset-4 sm:block">{linkText}</Link>}</div>;
}
