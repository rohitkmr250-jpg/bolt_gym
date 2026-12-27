import { Check, Crown } from 'lucide-react';
import { PLANS } from '@/data/content';

export default function Membership() {
  return (
    <section id="pricing" className="container-x py-24 sm:py-32">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="section-label justify-center">Membership Plans</span>
        <h2 className="section-title">
          Choose Your <span className="text-neon">Plan</span>
        </h2>
        <p className="mt-5 text-base leading-relaxed text-neutral-400">
          Flexible memberships with no hidden fees. Cancel anytime. Every plan includes
          full access to our premium facility.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
        {PLANS.map((plan, i) => (
          <div
            key={plan.name}
            className={`reveal relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-2 ${
              plan.featured
                ? 'border-neon bg-gradient-to-b from-neon/10 to-ink-800 shadow-[0_0_50px_rgba(163,230,53,0.15)] lg:scale-[1.04]'
                : 'border-white/10 bg-ink-800 hover:border-neon/30'
            }`}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            {plan.featured && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-neon px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-950">
                <Crown className="h-3.5 w-3.5" />
                Best Value
              </span>
            )}

            <div>
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                {plan.period}
              </p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-5xl font-bold text-white">${plan.price}</span>
                <span className="mb-1.5 text-sm text-neutral-400">/{plan.period.toLowerCase()}</span>
              </div>
            </div>

            <ul className="mt-7 flex-1 space-y-3.5">
              {plan.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm text-neutral-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neon/15 text-neon">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={`mt-8 w-full ${
                plan.featured ? 'btn-primary' : 'btn-ghost'
              }`}
            >
              Join Now
            </a>
          </div>
        ))}
      </div>

      <p className="reveal mt-10 text-center text-sm text-neutral-500">
        Prices shown in USD. Sample pricing — easily editable in the code.
      </p>
    </section>
  );
}
