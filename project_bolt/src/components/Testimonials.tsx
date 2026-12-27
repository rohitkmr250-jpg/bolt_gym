import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '@/data/content';

export default function Testimonials() {
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="section-label justify-center">Success Stories</span>
        <h2 className="section-title">
          Real People. <span className="text-neon">Real Results.</span>
        </h2>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <figure
            key={t.name}
            className="reveal relative flex flex-col rounded-2xl border border-white/5 bg-ink-800 p-7 transition-all duration-300 hover:border-neon/30"
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <Quote className="h-9 w-9 text-neon/30" />
            <div className="mt-3 flex gap-1">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-4 w-4 fill-neon text-neon" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-neutral-300">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
              <img
                src={t.img}
                alt={t.name}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-neon/40"
              />
              <div>
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-neon">{t.result}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
