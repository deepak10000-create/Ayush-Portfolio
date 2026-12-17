'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import { easeOut, viewport } from '@/lib/motion';

const FinalContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio note from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n${formData.name}\n${formData.email}`);
    window.location.href = `mailto:ayushmishra25111@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-16 border-t border-white/10 py-20">
      <motion.div
        className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.85fr_1.15fr]"
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.16 } },
        }}
      >
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
          }}
        >
          <p className="text-xs uppercase tracking-[0.22em] text-amber">Contact</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-cream md:text-5xl">
            Tell me what you are building.
          </h2>
          <p className="mt-4 max-w-md text-muted">
            A new product, a release, or a team that needs a React Native lead — send a note.
          </p>

          <ul className="mt-8 space-y-4 text-sm">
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
            <li className="flex items-center gap-3 text-muted">
              <MapPin size={16} className="text-amber" />
              Raipur, Chhattisgarh, India
            </li>
          </ul>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOut } },
          }}
          className="rounded-3xl border border-white/10 bg-panel p-6 md:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-2 block text-muted">Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-cream placeholder:text-white/25 focus:border-amber focus:outline-none"
                placeholder="Your name"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-2 block text-muted">Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full rounded-xl border border-white/10 bg-ink px-4 py-3 text-cream placeholder:text-white/25 focus:border-amber focus:outline-none"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label className="mt-4 block text-sm">
            <span className="mb-2 block text-muted">Message</span>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={5}
              className="w-full resize-none rounded-xl border border-white/10 bg-ink px-4 py-3 text-cream placeholder:text-white/25 focus:border-amber focus:outline-none"
              placeholder="What do you need built?"
            />
          </label>

          <button
            type="submit"
            className="mt-5 w-full rounded-full bg-amber py-3 text-sm font-semibold text-ink transition duration-500 ease-out hover:-translate-y-0.5 hover:bg-[#f0c57a] sm:w-auto sm:px-8"
          >
            Send message
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
};

export default FinalContact;
