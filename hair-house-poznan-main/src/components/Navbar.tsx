import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { booksyUrl, rating } from '@/data/salon';

const links = [
  { label: 'Usługi', href: '#cennik' },
  { label: 'Zespół', href: '#zespol' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/85 backdrop-blur-md border-b border-linen shadow-[0_1px_0_rgba(30,29,27,0.02)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 py-4">
        <a
          href="#top"
          className={`font-serif text-lg sm:text-xl tracking-wide transition-colors duration-300 ${
            scrolled ? 'text-espresso' : 'text-cream'
          }`}
        >
          HAIR&nbsp;HOUSE
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors duration-300 hover:opacity-70 ${
                scrolled ? 'text-espresso' : 'text-cream/90'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-olive hover:shadow-lg"
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          Rezerwacja Booksy
        </a>
      </nav>

      <div
        className={`md:hidden flex justify-center gap-2 pb-2 transition-colors duration-300 ${
          scrolled ? 'text-olive' : 'text-cream/80'
        }`}
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              scrolled ? 'hover:bg-linen' : 'hover:bg-white/10'
            }`}
          >
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
