'use client';

import { motion } from 'framer-motion';
import { Reveal, easeOut, viewport } from '@/lib/motion';

const roles = [
  {
    period: 'May 2026 — Present',
    title: 'Senior Software Developer',
    company: 'Deloitte India · via Kudzu Infotech',
    place: 'Raipur',
    points: [
      'Led React Native development for Dharohar, the Chhattisgarh Government property registration platform, on iOS and Android.',
      'Built registration workflows: property search, guideline rate lookup, document validation, Sub-Registrar Office slot booking, objection management, and stamp duty and fee calculation.',
      'Integrated E-Sign and online payments with callback handling, plus the home page, service dashboard, and document and property photo uploads.',
    ],
  },
  {
    period: 'Jan 2025 — Apr 2026',
    title: 'Consultant, React Native Lead',
    company: 'Pragmatyc',
    place: 'Nagpur',
    points: [
      'Led mobile features for Insterra, a career networking product in the style of LinkedIn: user feeds, tagging, advanced search, and the Job Opportunity module.',
      'Built Have You Met, a dating app with swipe matching, 60fps animations, real-time chat, and media handling.',
      'Improved responsiveness and stability through screen rendering work, REST API consumption, and bug fixing.',
    ],
  },
  {
    period: 'Aug 2020 — Dec 2024',
    title: 'Software Developer',
    company: 'Magure Software',
    place: 'Raipur',
    points: [
      'Built and scaled Fourc Health in React Native: patient onboarding, appointments, profiles, and health record tracking.',
      'Designed and deployed REST APIs and microservices with Python, Django, MySQL, and AWS EC2.',
      'Integrated Firebase authentication, push notifications, and real-time sync, and worked through production bottlenecks.',
    ],
  },
  {
    period: 'Dec 2019 — Apr 2020',
    title: 'Software Developer Intern',
    company: 'Magure Software',
    place: 'Raipur',
    points: [
      'Built web interfaces with React.js and wrote Python automation scripts for backend workflows.',
      'Contributed to IoT prototypes connecting hardware sensors with cloud endpoints.',
    ],
  },
  {
    period: 'Aug 2018 — Oct 2018',
    title: 'Software Developer Intern',
    company: 'Techment Technology',
    place: 'Bhilai',
    points: [
      'Built responsive pages and CMS workflows with HTML, CSS, and WordPress.',
    ],
  },
];

const FinalExperience = () => {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-amber">Experience</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Five years, from intern to lead.
          </h2>
          <p className="mt-4 text-muted">
            Senior software developer at Deloitte India, through Kudzu Infotech, on Chhattisgarh
            property registration. Before that, React Native lead work at Pragmatyc and product
            work at Magure Software. B.Tech (Hons.) in Information Technology from Shri
            Shankaracharya Institute of Professional Management and Technology, Raipur.
          </p>
        </Reveal>

        <motion.ol
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.14 } },
          }}
          className="mt-12 space-y-4"
        >
          {roles.map((role) => (
            <motion.li
              key={`${role.company}-${role.period}`}
              variants={{
                hidden: { opacity: 0, y: 24 },
                show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: easeOut } },
              }}
              className="rounded-3xl border border-white/10 bg-panel p-6 md:p-8"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-display text-xl font-semibold text-cream">{role.title}</h3>
                  <p className="mt-1 text-sm text-mint">
                    {role.company}
                    <span className="text-muted"> · {role.place}</span>
                  </p>
                </div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{role.period}</p>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
                {role.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
};

export default FinalExperience;
