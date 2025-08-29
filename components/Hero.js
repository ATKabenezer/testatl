"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url(/hero-bg.jpg)" }}>
      <div className="absolute inset-0 bg-atlNavy/72" />
      <div className="relative px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="welcome-small">Welcome to ATL Technology</div>
          <h1 className="motto-line">Integrity, Precision, Performance.</h1>
        </motion.div>

        <a href="#services" className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center" aria-label="Scroll to services">
          <span className="arrow-down">↓</span>
        </a>
      </div>
    </section>
  );
}