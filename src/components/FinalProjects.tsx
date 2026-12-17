'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Reveal, easeOut, viewport } from '@/lib/motion';

const projects = [
  {
    id: 1,
    mark: 'DH',
    title: 'Dharohar',
    role: 'Senior React Native Developer',
    description:
      'Chhattisgarh Government property registration on iOS and Android: E-Sign, stamp duty payments, Sub-Registrar appointments, guideline rates, and document validation.',
    technologies: ['React Native', 'Redux Toolkit', 'REST', 'E-Sign'],
    featured: true,
    logo: '/dharohar-logo.png',
  },
  {
    id: 2,
    mark: 'IN',
    title: 'Insterra',
    role: 'Technical Lead & React Native Developer',
    description:
      'Career networking product, in the style of LinkedIn: profiles, job listings and applications, activity feeds, and real-time notifications.',
    technologies: ['React Native', 'Firebase', 'REST'],
    featured: true,
    logo: '/insterra-logo.png',
  },
  {
    id: 3,
    mark: 'HY',
    title: 'Have You Met',
    role: 'React Native Developer',
    description:
      'Dating app with swipe matching, real-time messaging, media sharing, and cross-platform animations.',
    technologies: ['React Native', 'Redux Toolkit', 'REST'],
    featured: false,
    logo: '/hym-logo.png',
  },
  {
    id: 4,
    mark: 'FH',
    title: 'Fourc Health',
    role: 'React Native & Full-Stack Developer',
    description:
      'Health app for appointments, medical records, and authentication. The Python and Django services were built separately from the mobile app.',
    technologies: ['React Native', 'Django', 'MySQL', 'AWS EC2'],
    featured: false,
    logo: '/fourc-logo.png',
  },
  {
    id: 5,
    mark: 'M56',
    title: 'M56 Studios',
    role: 'Backend Developer',
    description:
      'Assessment portal with a question bank, custom tests, automated scoring, and instant results.',
    technologies: ['Python', 'Django', 'MySQL', 'REST'],
    featured: false,
    logo: '/m56-logo.png',
    cover: true,
  },
];

const FinalProjects = () => {
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="scroll-mt-16 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-amber">Selected work</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Five products, from GovTech to health.
          </h2>
          <p className="mt-4 text-muted">
            Government property registration, career networking, a dating app, a health app, and a separate Django assessment portal.
          </p>
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } },
          }}
          className="mt-12 grid gap-4 md:grid-cols-2"
        >
          {projects.map((project) => (
            <motion.article
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 28 },
                show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: easeOut } },
              }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group flex flex-col rounded-3xl border border-white/10 bg-panel p-5 transition-colors duration-500 hover:border-amber/40 md:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl ${
                    'logo' in project && project.logo
                      ? 'bg-white'
                      : 'bg-ink font-display text-sm font-semibold tracking-wide text-amber ring-1 ring-white/15'
                  }`}
                >
                  {'logo' in project && project.logo ? (
                    <img
                      src={project.logo}
                      alt=""
                      className={`h-full w-full ${'cover' in project && project.cover ? 'object-cover' : 'object-contain p-1.5'}`}
                    />
                  ) : (
                    project.mark
                  )}
                </div>
                {project.featured && (
                  <span className="rounded-full border border-amber/40 px-2.5 py-1 text-[11px] uppercase tracking-wider text-amber">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="mt-5 font-display text-xl font-semibold text-cream">{project.title}</h3>
              <p className="mt-1 text-sm text-mint">{project.role}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full bg-white/5 px-2.5 py-1 text-xs text-cream/80">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FinalProjects;
