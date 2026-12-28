import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';
import { bento, booksyUrl } from '@/data/salon';

const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7 },
};

export default function Bento() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <motion.div {...fadeUp} className="mb-12 max-w-2xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Dlaczego MELANIN?
        </p>
        <h2 className="font-serif text-3xl leading-tight text-espresso sm:text-4xl md:text-5xl">
          Wszystko, czego potrzebujesz — w jednym miejscu
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <motion.article
          {...fadeUp}
          className="group relative col-span-1 min-h-[380px] overflow-hidden rounded-2xl border border-espresso/10 md:col-span-2 md:row-span-2 md:min-h-[520px]"
        >
          <img
            src={bento.main.image}
            alt={bento.main.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cream/95 via-cream/45 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7 sm:p-10">
            <h3 className="font-serif text-2xl text-espresso sm:text-3xl">
              {bento.main.title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-espresso/85 sm:text-base">
              {bento.main.description}
            </p>
            <a
              href="#cennik"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-espresso/40 px-5 py-2.5 text-sm font-medium text-espresso transition-all duration-300 hover:border-olive hover:bg-olive hover:text-cream"
            >
              Zobacz cennik
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </motion.article>

        <motion.article
          {...fadeUp}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="group relative min-h-[260px] overflow-hidden rounded-2xl border border-espresso/10"
        >
          <img
            src={bento.hairSpa.image}
            alt={bento.hairSpa.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cream/95 via-cream/50 to-transparent" />
          <div className="relative flex h-full flex-col justify-end p-7">
            <h3 className="font-serif text-xl text-espresso sm:text-2xl">
              {bento.hairSpa.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/85">
              {bento.hairSpa.description}
            </p>
          </div>
        </motion.article>

        <motion.a
          {...fadeUp}
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          transition={{ duration: 0.7, delay: 0.2 }}
          className="group flex min-h-[260px] flex-col justify-between rounded-2xl border border-olive/30 bg-linen p-7 transition-all duration-300 hover:border-olive hover:bg-olive/10"
        >
          <span className="flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
            ))}
          </span>
          <div>
            <h3 className="font-serif text-2xl text-espresso sm:text-3xl">
              {bento.rating.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/70">
              {bento.rating.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-olive transition-all duration-300 group-hover:gap-3">
              Zobacz opinie na Booksy
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </motion.a>
      </div>
    </section>
  );
}
