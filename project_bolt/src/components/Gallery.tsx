import { ZoomIn } from 'lucide-react';
import { GALLERY } from '@/data/content';

export default function Gallery() {
  return (
    <section id="gallery" className="relative bg-ink-900 py-24 sm:py-32">
      <div className="container-x">
        <div className="reveal mx-auto max-w-2xl text-center">
          <span className="section-label justify-center">Gallery</span>
          <h2 className="section-title">
            Inside <span className="text-neon">IRONFORGE</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-neutral-400">
            Take a look around the floor — the equipment, the energy, and the people
            who make this place more than four walls.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[200px] grid-cols-2 gap-4 sm:auto-rows-[240px] md:grid-cols-4">
          {GALLERY.map((g, i) => (
            <div
              key={g.src}
              className={`reveal group relative overflow-hidden rounded-xl ${
                i === 0 || i === 5 ? 'col-span-2 row-span-1 sm:row-span-2' : ''
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-ink-950/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-neon/90 text-ink-950">
                  <ZoomIn className="h-5 w-5" strokeWidth={2.5} />
                </span>
              </div>
              <span className="pointer-events-none absolute inset-0 rounded-xl ring-2 ring-inset ring-neon/0 transition-all duration-300 group-hover:ring-neon/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
