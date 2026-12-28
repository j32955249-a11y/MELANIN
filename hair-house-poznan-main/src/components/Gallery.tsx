import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { booksyUrl } from '@/data/salon';

const galleryItems = [
  {
    image: '/1.jpg.png',
    label: 'Barber & Fade',
    alt: 'Męskie strzyżenie fade w MELANIN feat. Barber',
  },
  {
    image: '/2.jpg.png',
    label: 'Manicure',
    alt: 'Stylizacja paznokci manicure w MELANIN feat. Barber',
  },
  {
    image: '/3.jpg.png',
    label: 'Stylizacja rzęs',
    alt: 'Przedłużanie i stylizacja rzęs w MELANIN feat. Barber',
  },
  {
    image: '/4.jpg.png',
    label: 'Koloryzacja blond',
    alt: 'Koloryzacja blond i cięcie bob w MELANIN feat. Barber',
  },
];

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="scroll-mt-24 mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-12 text-center"
      >
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-olive">
          Portfolio
        </p>
        <h2 className="font-serif text-3xl leading-tight text-espresso sm:text-4xl md:text-5xl">
          Wybrane efekty
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {galleryItems.map((item, i) => (
          <motion.div
            key={item.image}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-espresso/10 bg-linen"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4 pt-14">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
                {item.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-10 text-center"
      >
        <a
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-linen px-6 py-3 text-sm font-semibold text-espresso transition-all duration-300 hover:border-olive hover:bg-olive hover:text-cream"
        >
          Zobacz więcej na Booksy
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </motion.div>
    </section>
  );
}
