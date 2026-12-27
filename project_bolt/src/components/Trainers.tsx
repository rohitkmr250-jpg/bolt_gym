import { Instagram, Facebook, Linkedin, Dumbbell } from 'lucide-react';
import { TRAINERS } from '@/data/content';

export default function Trainers() {
  return (
    <section id="trainers" className="container-x py-24 sm:py-32">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="section-label justify-center">Meet The Team</span>
        <h2 className="section-title">
          Coaches Who <span className="text-neon">Care</span>
        </h2>
        <p className="mt-5 text-base leading-relaxed text-neutral-400">
          Our certified trainers bring decades of combined experience and a genuine
          commitment to your progress.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TRAINERS.map((t, i) => (
          <article
            key={t.name}
            className="reveal group relative overflow-hidden rounded-2xl bg-ink-800"
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src={t.img}
                alt={t.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-ink-800/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 flex translate-y-4 items-center gap-2 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {[Instagram, Facebook, Linkedin].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#contact"
                    aria-label={`${t.name} social link`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-neon hover:text-ink-950"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="p-5">
              <h3 className="text-lg font-bold text-white">{t.name}</h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neon">
                <Dumbbell className="h-3.5 w-3.5" />
                {t.role}
              </p>
              <p className="mt-2 text-xs text-neutral-400">{t.exp} experience</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {t.specs.map((sp) => (
                  <span
                    key={sp}
                    className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] font-medium text-neutral-300"
                  >
                    {sp}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
