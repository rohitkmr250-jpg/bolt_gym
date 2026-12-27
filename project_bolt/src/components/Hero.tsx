import { ArrowRight, Play, Star } from 'lucide-react';
import { IMAGES, STATS } from '@/data/content';

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroBg}
          alt="Athlete lifting weights in the gym"
          className="h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/85 to-ink-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-ink-950/60" />
      </div>

      <div className="container-x relative z-10 pt-28 pb-16">
        <div className="max-w-3xl">
          <div className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-neon">
            <Star className="h-3.5 w-3.5 fill-neon" />
            Premium Fitness Club
          </div>

          <h1 className="animate-fade-up mt-6 text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
            Build Your Body.
            <br />
            <span className="text-neon">Transform</span> Your Life.
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-neutral-300 sm:text-lg [animation-delay:120ms]">
            IRONFORGE is more than a gym — it's where limits get broken. Train with elite coaches,
            world-class equipment, and a community that refuses to settle for average.
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center gap-4 [animation-delay:220ms]">
            <a href="#pricing" className="btn-primary">
              Join Now
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#programs" className="btn-ghost">
              <Play className="h-4 w-4" />
              Explore Plans
            </a>
          </div>

          <dl className="animate-fade-up mt-14 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4 [animation-delay:320ms]">
            {STATS.map((s) => (
              <div key={s.label} className="border-l-2 border-neon/50 pl-4">
                <dt className="font-display text-3xl font-bold text-white">{s.value}</dt>
                <dd className="mt-1 text-xs font-medium uppercase tracking-wider text-neutral-400">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 border-y border-white/5 bg-ink-900/60 py-3 backdrop-blur-sm">
        <div className="flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
            {[...MARQUEE, ...MARQUEE].map((t, i) => (
              <span
                key={i}
                className="flex items-center gap-3 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-widest text-neutral-500"
              >
                {t}
                <span className="h-1.5 w-1.5 rounded-full bg-neon" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const MARQUEE = [
  'Strength Training',
  'Personal Coaching',
  'HIIT Cardio',
  'Yoga & Mobility',
  'Muscle Building',
  'Weight Loss',
  'Group Classes',
];
