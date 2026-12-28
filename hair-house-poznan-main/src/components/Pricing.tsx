import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, Crown } from 'lucide-react';
import { booksyUrl, serviceCategories } from '@/data/salon';

export default function Pricing() {
  const [active, setActive] = useState(0);
  const [isClub, setIsClub] = useState(false);
  const category = serviceCategories[active];

  return (
    <section id="cennik" className="scroll-mt-24 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
            Cennik
          </p>
          <h2 className="font-serif text-3xl leading-tight text-espresso sm:text-4xl md:text-5xl">
            Usługi i ceny
          </h2>
        </motion.div>

        {/* Przełącznik Ceny standardowe / MELANIN CLUB */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mb-8 flex justify-center"
        >
          <div className="inline-flex items-center rounded-full border border-espresso/15 bg-linen p-1">
            <button
              onClick={() => setIsClub(false)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                !isClub
                  ? 'bg-espresso text-cream shadow-md'
                  : 'text-espresso/70 hover:text-espresso'
              }`}
            >
              Ceny standardowe
            </button>
            <button
              onClick={() => setIsClub(true)}
              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                isClub
                  ? 'bg-olive text-cream shadow-md'
                  : 'text-espresso/70 hover:text-olive'
              }`}
            >
              <Crown className="h-3.5 w-3.5" />
              MELANIN CLUB
            </button>
          </div>
        </motion.div>

        {/* Zakładki kategorii */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mb-10 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          {serviceCategories.map((cat, i) => (
            <button
              key={cat.name}
              onClick={() => setActive(i)}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-6 sm:text-sm ${
                active === i
                  ? 'bg-olive text-cream shadow-lg'
                  : 'border border-espresso/10 bg-linen text-espresso/80 hover:border-olive/50 hover:text-espresso'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Lista usług */}
        <div
          key={`${active}-${isClub}`}
          className="overflow-hidden rounded-2xl border border-espresso/10 bg-linen shadow-[0_12px_48px_rgba(0,0,0,0.45)]"
        >
          {isClub && (
            <div className="flex items-center justify-center gap-2 border-b border-olive/30 bg-olive/10 px-6 py-3 text-center text-xs font-medium text-olive-light sm:text-sm">
              <Crown className="h-4 w-4 shrink-0 text-olive" />
              <span>
                Kartę MELANIN CLUB możesz kupić przed wizytą w salonie i korzystać z niższych cen na wybrane usługi.
              </span>
            </div>
          )}

          {category.services.map((service, i) => {
            const hasClubDiscount = isClub && Boolean(service.clubPrice);

            return (
              <div
                key={service.name}
                className={`flex flex-col gap-3 p-6 transition-colors duration-200 hover:bg-espresso/[0.03] sm:flex-row sm:items-center sm:justify-between sm:p-8 ${
                  i !== category.services.length - 1
                    ? 'border-b border-espresso/10'
                    : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg text-espresso sm:text-xl">
                      {service.name}
                    </h3>
                    {hasClubDiscount && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-olive/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-olive">
                        <Crown className="h-2.5 w-2.5" />
                        Club
                      </span>
                    )}
                  </div>
                  {service.note && (
                    <p className="mt-1.5 text-sm leading-relaxed text-espresso/60">
                      {service.note}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center justify-between gap-5 sm:justify-end sm:gap-8">
                  <span className="inline-flex items-center gap-1.5 text-sm text-espresso/60">
                    <Clock className="h-4 w-4 text-olive/80" />
                    {service.duration}
                  </span>
                  <div className="flex flex-col items-end">
                    {hasClubDiscount ? (
                      <>
                        <span className="text-xs text-espresso/40 line-through">
                          {service.price}
                        </span>
                        <span className="font-serif text-xl text-olive sm:text-2xl">
                          {service.clubPrice}
                        </span>
                      </>
                    ) : (
                      <span className="font-serif text-xl text-espresso sm:text-2xl">
                        {service.price}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="flex flex-col items-center justify-between gap-4 border-t border-espresso/10 bg-[#141414] p-6 sm:flex-row sm:p-8">
            <p className="text-center text-sm text-espresso/75 sm:text-left">
              Nie jesteś pewna/y, która usługa będzie odpowiednia? Skonsultuj z nami — dobierzemy metodę do Twoich włosów.
            </p>
            <a
              href={booksyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-olive px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:bg-olive-light hover:shadow-lg"
            >
              Zarezerwuj termin
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
