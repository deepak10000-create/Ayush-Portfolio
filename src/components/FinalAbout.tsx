'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Download, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal, easeOut, viewport } from '@/lib/motion';

const groups = [
  {
    title: 'Mobile',
    items: ['React Native', 'JavaScript', 'Redux Toolkit', 'React.js'],
  },
  {
    title: 'Backend',
    items: ['Python', 'Django', 'REST APIs', 'MySQL'],
  },
  {
    title: 'Cloud',
    items: ['AWS EC2', 'Firebase', 'Payments & E-Sign', 'Git'],
  },
];

const FinalAbout = () => {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-16 border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.22em] text-amber">About</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Mobile first. Full-stack when the product needs it.
          </h2>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.16 } },
          }}
          className="mt-12 grid gap-10 md:grid-cols-[1.15fr_0.85fr]"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
            }}
            className="space-y-5 text-base leading-relaxed text-muted"
          >
            <p>
              Senior software developer with 5+ years building cross-platform mobile apps for iOS
              and Android. I also work as a mobile full-stack developer. Python and Django are a
              separate line of work, used when a product needs its own backend.
            </p>
            <p>
              The products include a government property registration project, a career networking
              product in the style of LinkedIn, a dating app, and a health app. The work runs from
              architecture and reusable UI through to release.
            </p>
            <p>
              On the backend side, that separate work covers Django, MySQL, and AWS, including
              payments, E-Sign callbacks, and production APIs.
            </p>
          </motion.div>

          <motion.aside
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
            }}
            className="rounded-3xl border border-white/10 bg-panel p-6"
          >
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
                <img
                  src="/profile-photo.png"
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-cream">Aayush Mishra</p>
                <p className="text-sm text-amber">Mobile & Mobile Full-Stack Developer</p>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-3 text-muted">
                <MapPin size={16} className="text-amber" />
                Raipur, Chhattisgarh, India
              </li>
              <li>
                <a href="mailto:ayushmishra25111@gmail.com" className="flex items-center gap-3 text-muted transition hover:text-cream">
                  <Mail size={16} className="text-amber" />
                  ayushmishra25111@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917000236006" className="flex items-center gap-3 text-muted transition hover:text-cream">
                  <Phone size={16} className="text-amber" />
                  +91 7000236006
                </a>
              </li>
            </ul>

            <a
              href="/Aayush_Mishra_Resume.pdf"
              download="Aayush_Mishra_Resume.pdf"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-cream transition hover:border-amber hover:text-amber"
            >
              <Download size={15} />
              Download resume
            </a>
          </motion.aside>
        </motion.div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.8, delay: index * 0.1, ease: easeOut }}
              whileHover={reduce ? undefined : { y: -4 }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-colors duration-500 hover:border-white/20"
            >
              <h3 className="font-display text-lg font-semibold text-cream">{group.title}</h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FinalAbout;
