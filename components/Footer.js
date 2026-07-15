import Link from "next/link";
export default function Footer() {
  return <footer className="container-site mt-20 pb-8"><div className="flex flex-col items-center justify-between gap-3 border-t-[3px] border-black pt-6 text-sm font-bold sm:flex-row"><p>© 2026 王淼个人网站</p><div className="flex gap-5"><Link href="/articles">文章</Link><Link href="/contact">联系我</Link><span>持续实践，持续分享 ✦</span></div></div></footer>;
}
