import { Dumbbell, Instagram, Facebook, Twitter, Youtube, ArrowUp } from 'lucide-react';
import { GYM, NAV_LINKS } from '@/data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon text-ink-950">
                <Dumbbell className="h-6 w-6" strokeWidth={2.5} />
              </span>
              <span className="font-display text-xl font-bold uppercase tracking-wider text-white">
                Iron<span className="text-neon">forge</span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-400">
              Premium fitness training for every body. Build strength, lose weight, and
              transform your life with expert coaching.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#contact"
                  aria-label="Social media link"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-neutral-400 transition-all hover:border-neon hover:bg-neon hover:text-ink-950"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-neon"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-neutral-400">
              <li className="leading-relaxed">{GYM.address}</li>
              <li>
                <a href={`tel:${GYM.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-neon">
                  {GYM.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${GYM.email}`} className="transition-colors hover:text-neon">
                  {GYM.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Opening Hours</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {GYM.hours.map((h) => (
                <li key={h.day} className="flex flex-col">
                  <span className="text-neutral-400">{h.day}</span>
                  <span className="font-semibold text-white">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-neutral-500">
            &copy; {year} {GYM.name}. All rights reserved.
          </p>
          <a
            href="#home"
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400 transition-colors hover:text-neon"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
