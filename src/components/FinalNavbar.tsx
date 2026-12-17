'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const FinalNavbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('#home');
  const [mounted, setMounted] = useState(false);

  const goTo = (href: string) => {
    setActive(href);
    setOpen(false);
    const target = document.querySelector(href);
    window.setTimeout(() => {
      document.body.style.overflow = '';
      if (target instanceof HTMLElement) {
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
      history.replaceState(null, '', href);
    }, 30);
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((section): section is HTMLElement => section instanceof HTMLElement);

    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const marker = window.scrollY + 120;
      let current = sections[0]?.id ? `#${sections[0].id}` : '#home';
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = `#${section.id}`;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) current = '#contact';
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] border-b backdrop-blur-xl transition-all duration-500 ${
        scrolled
          ? 'border-white/10 bg-ink/90 shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
          : 'border-transparent bg-ink/40'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            goTo('#home');
          }}
          className="flex items-center gap-3"
        >
          <span className="inline-flex h-9 w-9 overflow-hidden rounded-full ring-1 ring-amber/70">
            <img
              src="/profile-photo.png"
              alt=""
              className="h-full w-full object-cover object-[center_18%]"
            />
          </span>
          <span className="font-display text-sm font-semibold tracking-[0.18em] text-cream">
            AAYUSH
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(event) => {
                event.preventDefault();
                goTo(link.href);
              }}
              className={`group relative text-sm transition-colors duration-300 hover:text-cream ${
                active === link.href ? 'text-cream' : 'text-muted'
              }`}
            >
              {link.name}
              <span
                className={`absolute -bottom-1 left-0 h-px w-full origin-left bg-amber transition-transform duration-500 ease-out ${
                  active === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            goTo('#contact');
          }}
          className="group hidden h-10 items-center gap-2 rounded-full bg-amber px-4 text-sm font-semibold text-ink shadow-[0_8px_24px_rgba(231,177,90,0.28)] transition duration-500 ease-out hover:bg-[#f0c57a] hover:shadow-[0_10px_28px_rgba(231,177,90,0.4)] md:inline-flex"
        >
          Get in touch
          <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-0.5" />
        </a>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-cream md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mounted &&
        open &&
        createPortal(
          <nav className="fixed inset-x-0 top-16 bottom-0 z-[80] overflow-y-auto border-t border-white/10 bg-ink px-5 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    goTo(link.href);
                  }}
                  className="rounded-lg px-3 py-3 text-base text-cream active:bg-white/10"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  goTo('#contact');
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-amber px-4 py-3 text-sm font-semibold text-ink"
              >
                Get in touch
                <ArrowRight size={15} />
              </a>
            </div>
          </nav>,
          document.body,
        )}
    </header>
  );
};

export default FinalNavbar;
