import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { booksyUrl } from '@/data/salon';

const links = [
  { label: 'Usługi', href: '#cennik' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Przed i po', href: '#przed-po' },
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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-espresso/10 bg-cream/90 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
          : 'bg-gradient-to-b from-cream/70 to-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#top"
          className="font-serif text-lg tracking-wide text-espresso transition-colors duration-300 hover:text-olive sm:text-xl"
        >
          MELANIN
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-espresso/85 transition-colors duration-300 hover:text-olive"
            >
              {l.label}
            </a>
          ))}
        </div>

        <a
          href={booksyUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-olive px-5 py-2.5 text-sm font-semibold text-cream transition-all duration-300 hover:bg-olive-light hover:shadow-lg"
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          Rezerwacja Booksy
        </a>
      </nav>

      <div className="flex items-center justify-center gap-1 overflow-x-auto whitespace-nowrap px-2 pb-2.5 text-espresso/80 md:hidden">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="shrink-0 rounded-full px-2 py-1 text-[11px] font-medium transition-colors hover:bg-espresso/10 hover:text-olive"
          >
            {l.label}
          </a>
        ))}
      </div>
    </header>
  );
}
