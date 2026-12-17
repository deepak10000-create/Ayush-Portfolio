"use client";

import FinalNavbar from '@/components/FinalNavbar';
import FinalHero from '@/components/FinalHero';
import FinalAbout from '@/components/FinalAbout';
import FinalExperience from '@/components/FinalExperience';
import FinalProjects from '@/components/FinalProjects';
import FinalContact from '@/components/FinalContact';
import Atmosphere from '@/components/Atmosphere';

export default function Home() {
  return (
    <div className="relative min-h-screen text-cream">
      <Atmosphere />
      <div className="relative z-10">
        <FinalNavbar />
        <main>
          <FinalHero />
          <FinalAbout />
          <FinalExperience />
          <FinalProjects />
          <FinalContact />
        </main>
        <footer className="border-t border-white/10 py-8">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted sm:flex-row">
            <p>© {new Date().getFullYear()} Aayush Mishra</p>
            <p>Mobile & Mobile Full-Stack Developer · Raipur</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
