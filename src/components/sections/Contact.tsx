"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SocialIcons } from "@/components/ui";
import { STUDIO_EMAIL } from "@/lib/site";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}`;
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-studio py-16 pb-28 md:py-28">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 sm:px-8 sm:gap-14 lg:grid-cols-2 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">
            05 / Contact
          </p>
          <h2 className="mt-4 font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-ink md:text-7xl md:leading-[0.95]">
            Tell us what you&apos;re building.
          </h2>
          <p className="mt-4 max-w-md text-mute">
            Write to the studio and we typically reply within a day.
          </p>
          <ul className="mt-10 space-y-4 text-sm">
            <li>
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="break-all text-ink underline decoration-line underline-offset-4 hover:text-mute"
              >
                {STUDIO_EMAIL}
              </a>
            </li>
            <li className="text-mute">Lagos, Nigeria · Available worldwide</li>
          </ul>
          <SocialIcons className="mt-8" />
        </motion.div>

        <motion.form
          onSubmit={handleContactSubmit}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-ink">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="w-full border-b border-line bg-transparent py-3 text-ink outline-none focus:border-ink"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-ink">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className="w-full border-b border-line bg-transparent py-3 text-ink outline-none focus:border-ink"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-ink">
              Project
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={5}
              className="w-full resize-none border-b border-line bg-transparent py-3 text-ink outline-none focus:border-ink"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black px-8 py-4 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-lime hover:text-black sm:w-auto"
          >
            Send Message ↗
          </button>
        </motion.form>
      </div>
    </section>
  );
}
