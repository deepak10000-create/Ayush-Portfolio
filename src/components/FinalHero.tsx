'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { easeOut } from '@/lib/motion';

const stats = [
  { number: '5+', label: 'Years' },
  { number: '5', label: 'Products' },
  { number: '2020', label: 'B.Tech, IT' },
];

const FinalHero = () => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 72]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 36]);

  return (
    <section id="home" ref={ref} className="grain relative overflow-hidden pt-16">
      <div className="orb pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-amber/20 blur-3xl" />
      <div className="orb orb-slow pointer-events-none absolute -right-16 top-10 h-80 w-80 rounded-full bg-mint/15 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-16 md:grid-cols-[1.2fr_0.8fr] md:pb-20 md:pt-24">
        <motion.div style={{ y: copyY }}>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.05, ease: easeOut }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wide text-mint"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-mint" />
            Mobile & Mobile Full-Stack Developer
          </motion.p>

          <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-tight text-cream sm:text-6xl md:text-7xl">
            {['Aayush', 'Mishra'].map((word, index) => (
              <motion.span
                key={word}
                className={`block ${index === 1 ? 'text-amber' : ''}`}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.12 + index * 0.1, ease: easeOut }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: easeOut }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            I build mobile apps for iOS and Android, and I also deliver products as a mobile
            full-stack developer. Python and Django are separate backend work. Recent projects
            include government property registration, career networking in the style of LinkedIn,
            a dating app, and a health app.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.55, ease: easeOut }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#contact"
              className="rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink transition duration-500 ease-out hover:-translate-y-0.5 hover:bg-[#f0c57a]"
            >
              Hire me
            </a>
            <a
              href="#projects"
              className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-cream transition duration-500 ease-out hover:-translate-y-0.5 hover:border-white/40"
            >
              View work
            </a>
            <a
              href="/Aayush_Mishra_Resume.pdf"
              download="Aayush_Mishra_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm text-muted transition duration-500 hover:text-cream"
            >
              <Download size={16} />
              Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: photoY }} className="relative mx-auto w-full max-w-sm">
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.15, delay: 0.2, ease: easeOut }}
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-amber/30 to-mint/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-panel shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <img
                src="/profile-photo.png"
                alt="Aayush Mishra"
                className="block h-auto w-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="border-y border-white/10">
        <div className="mx-auto grid max-w-6xl grid-cols-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 + index * 0.08, ease: easeOut }}
              className="border-white/10 px-5 py-5 max-md:border-r max-md:last:border-r-0 md:border-r md:last:border-r-0"
            >
              <p className="font-display text-3xl font-semibold text-cream">{stat.number}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.a
        href="#about"
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        className="mx-auto flex w-fit items-center gap-2 py-6 text-xs uppercase tracking-[0.2em] text-muted transition hover:text-cream"
      >
        About
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
};

export default FinalHero;
