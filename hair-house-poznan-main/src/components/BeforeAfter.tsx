import { useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';

interface SliderCardProps {
  title: string;
  category: string;
  beforeSrc: string;
  afterSrc: string;
}

function SliderCard({ title, category, beforeSrc, afterSrc }: SliderCardProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="flex flex-col">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            {category}
          </p>
          <h3 className="mt-1 font-serif text-xl text-espresso sm:text-2xl">
            {title}
          </h3>
        </div>
        <span className="text-xs text-espresso/50">Przeciągnij suwak</span>
      </div>

      <div className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-2xl border border-espresso/10 bg-linen shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
        {/* Zdjęcie PO (tło) */}
        <img
          src={afterSrc}
          alt={`${title} - po`}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />

        {/* Zdjęcie PRZED (warstwa przycinana) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeSrc}
            alt={`${title} - przed`}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Etykiety Przed / Po */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-espresso/20 bg-cream/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-espresso backdrop-blur-sm">
          Przed
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full border border-olive/40 bg-olive/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-cream backdrop-blur-sm">
          Po
        </span>

        {/* Pionowa linia i uchwyt suwaka */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-olive shadow-[0_0_12px_rgba(194,155,97,0.8)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-olive bg-cream/90 text-olive shadow-lg backdrop-blur-sm">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Niewidoczny input range do płynnej obsługi myszką i dotykiem */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`Porównanie przed i po: ${title}`}
          className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section
      id="przed-po"
      className="scroll-mt-24 border-t border-espresso/10 bg-[#141414] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Metamorfozy
          </p>
          <h2 className="font-serif text-3xl leading-tight text-espresso sm:text-4xl md:text-5xl">
            Przed i po
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12"
        >
          <SliderCard
            category="Strefa Damska"
            title="Koloryzacja & Odświeżenie Blondu"
            beforeSrc="/blond-before.jpg.png"
            afterSrc="/blond-after.jpg.png"
          />
          <SliderCard
            category="Barber"
            title="Męskie Strzyżenie & Fade"
            beforeSrc="/barber-before.jpg.png"
            afterSrc="/barber-after.jpg.png"
          />
        </motion.div>
      </div>
    </section>
  );
}
