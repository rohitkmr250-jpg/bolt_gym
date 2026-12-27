import { ArrowRight } from 'lucide-react';
import { IMAGES } from '@/data/content';

export default function CtaBanner() {
  return (
    <section className="container-x py-12">
      <div className="reveal relative overflow-hidden rounded-3xl">
        <img
          src={IMAGES.ctaBanner}
          alt="Athlete lifting a barbell"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/30" />
        <div className="relative z-10 px-8 py-16 sm:px-16 sm:py-20">
          <h2 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Your Transformation Starts <span className="text-neon">Today</span>
          </h2>
          <p className="mt-4 max-w-md text-base text-neutral-300">
            First visit is on us. Come train, meet the team, and feel the IRONFORGE difference.
          </p>
          <a href="#contact" className="btn-primary mt-8">
            Book Your Free Trial
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
