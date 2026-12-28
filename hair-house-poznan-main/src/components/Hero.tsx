import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';
import { booksyUrl, hero, rating } from '@/data/salon';

const heroImage = '/hero.jpg.png';

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-cream"
    >
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Wnętrze salonu MELANIN feat. Barber w Poznaniu"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cream/85 via-cream/65 to-cream" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pb-20 pt-36 text-center sm:pt-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-olive/40 bg-cream/60 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-olive-light backdrop-blur-sm sm:text-xs sm:tracking-[0.18em]"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-olive" />
          {hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl leading-[1.15] text-espresso sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {hero.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-espresso/85 sm:text-lg"
        >
          {hero.subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={booksyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-olive px-8 py-4 text-sm font-semibold text-cream shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-olive-light hover:shadow-2xl"
          >
            {hero.ctaLabel}
          </a>
          <a
            href="#cennik"
            className="inline-flex items-center gap-2 rounded-full border border-espresso/40 bg-cream/40 px-8 py-4 text-sm font-semibold text-espresso backdrop-blur-sm transition-all duration-300 hover:border-olive hover:text-olive"
          >
            {hero.secondaryCta}
          </a>
        </motion.div>

        <motion.a
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 inline-flex items-center gap-2 text-sm text-espresso/90"
        >
          <span className="flex items-center gap-1.5 rounded-full border border-espresso/15 bg-linen/80 px-4 py-2 backdrop-blur-sm transition-colors hover:border-olive/50">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {rating.score.toFixed(1)} · {rating.count} opinii na {rating.source}
          </span>
        </motion.a>
      </div>
    </section>
  );
}
