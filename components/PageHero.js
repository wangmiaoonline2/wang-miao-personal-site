export default function PageHero({ label, title, description, color = "bg-yellow-300" }) {
  return <section className="container-site pb-12 pt-20 sm:pt-28"><span className={`eyebrow ${color}`}>{label}</span><h1 className="section-title mt-5 max-w-4xl">{title}</h1>{description && <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-neutral-600">{description}</p>}</section>;
}
