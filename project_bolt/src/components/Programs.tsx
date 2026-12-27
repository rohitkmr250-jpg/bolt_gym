import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS } from '@/data/content';

export default function Programs() {
  return (
    <section id="programs" className="container-x py-24 sm:py-32">
      <div className="reveal flex flex-col items-end justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <span className="section-label">Featured Programs</span>
          <h2 className="section-title max-w-xl">
            Train Smarter.
            <br />
            <span className="text-neon">Get Stronger.</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-neutral-400">
          Handcrafted programs led by certified coaches — engineered to fit your goals,
          your schedule, and your level.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROGRAMS.map((p, i) => (
          <article
            key={p.title}
            className="reveal group relative overflow-hidden rounded-2xl border border-white/5 bg-ink-800"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="relative h-72 overflow-hidden">
              <img
                src={p.img}
                alt={p.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-ink-800/30 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-neon px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
                {p.tag}
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
              <a
                href="#pricing"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-neon transition-all hover:gap-3"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <span className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-neon/0 transition-all duration-300 group-hover:ring-neon/40" />
          </article>
        ))}
      </div>
    </section>
  );
}
