import { WHY_CHOOSE } from '@/data/content';

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="absolute -left-32 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-neon/10 blur-3xl" />
      <div className="container-x relative">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label justify-center">Why Choose Us</span>
          <h2 className="section-title">
            We Don't Just Train — <span className="text-neon">We Transform</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-400">
            Everything at IRONFORGE is designed to make your fitness journey effective,
            sustainable, and genuinely enjoyable.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE.map((item, i) => (
            <div
              key={item.title}
              className="reveal group relative rounded-2xl border border-white/5 bg-ink-800/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-neon/40"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-neon/10 text-neon transition-colors duration-300 group-hover:bg-neon group-hover:text-ink-950">
                <item.icon className="h-7 w-7" strokeWidth={2} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
