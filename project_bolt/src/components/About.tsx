import { Check, Target, Eye } from 'lucide-react';
import { IMAGES, FACILITIES } from '@/data/content';

export default function About() {
  return (
    <section id="about" className="container-x py-24 sm:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="reveal relative">
          <div className="overflow-hidden rounded-3xl">
            <img
              src={IMAGES.aboutMain}
              alt="Athlete training in the gym"
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-4 border-ink-950 shadow-2xl sm:block">
            <img
              src={IMAGES.aboutSecondary}
              alt="Gym dumbbells"
              loading="lazy"
              className="w-full object-cover"
            />
          </div>
          <div className="absolute -left-5 top-6 rounded-2xl bg-neon px-6 py-5 text-ink-950 shadow-xl">
            <p className="font-display text-4xl font-bold leading-none">15+</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider">Years Strong</p>
          </div>
        </div>

        <div className="reveal [transition-delay:120ms]">
          <span className="section-label">About IRONFORGE</span>
          <h2 className="section-title">
            More Than A Gym — <span className="text-neon">A Movement</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-300">
            Since 2010, IRONFORGE has been the home of serious training. What started as a
            single weight room is now a 12,000 sq ft premium facility built on one belief:
            everyone deserves to feel powerful in their own body.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-white/5 bg-ink-800 p-5">
              <Target className="h-7 w-7 text-neon" />
              <h3 className="mt-3 text-base font-bold text-white">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                Make world-class training accessible and sustainable for every body and every goal.
              </p>
            </div>
            <div className="rounded-xl border border-white/5 bg-ink-800 p-5">
              <Eye className="h-7 w-7 text-neon" />
              <h3 className="mt-3 text-base font-bold text-white">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                To be the fitness community people trust for life — not just for a season.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Facilities & Equipment
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {FACILITIES.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-neutral-300">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neon/15 text-neon">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <a href="#pricing" className="btn-primary mt-9">
            Become a Member
          </a>
        </div>
      </div>
    </section>
  );
}
