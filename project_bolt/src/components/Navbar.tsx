import { useEffect, useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { NAV_LINKS, GYM } from '@/data/content';
import { useActiveSection } from '@/hooks/useReveal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.href.slice(1)));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ink-950/95 shadow-lg shadow-black/40 backdrop-blur-md'
          : 'bg-ink-950/90 backdrop-blur-md'
      }`}
    >
      <nav className="container-x flex h-18 items-center justify-between py-4">
        <a href="#home" className="group flex items-center gap-2.5" aria-label={`${GYM.name} home`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neon text-ink-950 transition-transform group-hover:scale-110">
            <Dumbbell className="h-6 w-6" strokeWidth={2.5} />
          </span>
          <span className="font-display text-xl font-bold uppercase tracking-wider text-white">
            Iron<span className="text-neon">forge</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? 'text-neon' : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-neon transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <a href="#pricing" className="btn-primary hidden lg:inline-flex !px-5 !py-2.5 !text-xs">
          Join Now
        </a>
      </nav>

      <div className="border-t border-white/10 lg:hidden">
        <ul className="container-x grid grid-cols-7 gap-0 py-1.5">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`flex min-h-8 items-center justify-center rounded-md px-0.5 text-[10px] font-bold uppercase tracking-[0.04em] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-neon text-ink-950'
                      : 'text-neutral-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}
