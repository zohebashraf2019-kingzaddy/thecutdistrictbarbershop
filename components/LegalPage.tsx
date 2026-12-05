import { BUSINESS } from "@/lib/business-config";

/** Simple legal page shell. Content is a starting template – have it reviewed before launch. */
export default function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string }[] }) {
  return (
    <section className="min-h-screen bg-ink px-6 pb-32 pt-36 md:px-10">
      <article className="mx-auto max-w-3xl">
        <span className="demo-badge">Template · review before launch</span>
        <h1 className="section-title mt-6">{title}</h1>
        <p className="mt-4 text-sm text-cream/45">
          {BUSINESS.name} · Last updated {updated}
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="font-condensed text-xl uppercase tracking-wide text-gold">{s.h}</h2>
              <p className="mt-3 leading-relaxed text-cream/70">{s.p}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
