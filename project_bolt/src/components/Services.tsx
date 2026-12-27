import { SERVICES } from '@/data/content';

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-neon/5 blur-3xl" />
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label justify-center">Our Services</span>
          <h2 className="section-title">
            Everything You Need To <span className="text-neon">Succeed</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-400">
            From your first session to your hundredth PR, our full spectrum of services
            supports every step of your journey.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="reveal group relative flex items-start gap-5 rounded-2xl border border-white/5 bg-ink-800/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon/40 hover:bg-ink-800"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-neon/10 text-neon transition-all duration-300 group-hover:rotate-6 group-hover:bg-neon group-hover:text-ink-950">
                <s.icon className="h-7 w-7" strokeWidth={2} />
              </span>
              <div>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
