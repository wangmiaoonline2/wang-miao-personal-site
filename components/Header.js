"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "首页"],
  ["/about", "关于我"],
  ["/articles", "文章"],
  ["/videos", "视频"],
  ["/services", "产品"],
];

export default function Header() {
  const pathname = usePathname();
  const active = (href) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  return (
    <header className="container-site relative z-50 pt-4 sm:pt-5">
      <div className="flex justify-center">
        <nav className="flex h-[42px] w-full max-w-[720px] items-center justify-evenly rounded-full border-2 border-black bg-white px-2 shadow-[0_4px_0_#151515] sm:h-[48px] sm:px-5">
          {links.map(([href, label]) => <Link key={href} href={href} className={`grid h-7 min-w-10 place-items-center whitespace-nowrap px-1 text-[10px] font-black transition sm:min-w-12 sm:px-2 sm:text-xs ${active(href) ? "border-2 border-black bg-white" : "border-2 border-transparent hover:bg-neutral-100"}`}>{label}</Link>)}
          <Link href="/contact" aria-label="联系我" title="联系我" className={`flex h-7 shrink-0 items-center justify-center gap-1 px-1.5 text-[10px] font-black transition sm:gap-1.5 sm:px-2 sm:text-xs ${pathname.startsWith("/contact") ? "border-2 border-black bg-white" : "border-2 border-transparent hover:bg-neutral-100"}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
            <span>联系我</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
