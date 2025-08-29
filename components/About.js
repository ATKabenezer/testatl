"use client";
import { motion } from "framer-motion";
export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <h2 className="section-title">About Us</h2>
          <p className="mt-5 text-lg text-slate-700 leading-relaxed">
            We are an emerging cybersecurity and technology solutions provider based in Addis Ababa, Ethiopia.
            We protect businesses from evolving digital threats and deliver innovative IT solutions that drive growth.
            Our consulting expertise helps organizations navigate complex challenges with clarity and confidence.
          </p>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="rounded-2xl overflow-hidden shadow-lg border border-atlGold/20">
          <img src="/hero-bg.jpg" alt="ATL Technology" className="w-full h-full object-cover" loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
}