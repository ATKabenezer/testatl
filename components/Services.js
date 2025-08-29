"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const services = [
  { title: "Cybersecurity Solutions", items: ["Threat Detection & Response (SIEM, SOAR, XDR)", "Endpoint Security (EDR, Antivirus, Patch Mgmt.)", "Cloud Security (Microsoft 365 / AWS / Azure protection)", "Identity & Access Management (IAM, MFA, SSO)", "Data Loss Prevention (DLP)"], icon: "🛡️" },
  { title: "Enterprise Network & Security", items: ["Next-Gen Firewalls & UTM", "Secure SD-WAN", "Network Access Control (NAC)", "VPN & Remote Access Solutions", "Wireless & LAN Infrastructure Design"], icon: "🌐" },
  { title: "Data Center Facility & Power", items: ["Server Virtualization & Storage Solutions", "Backup & Disaster Recovery (DR)", "Power Management (UPS, Generators)", "Data Center Cooling Systems", "Structured Cabling & Rack Solutions"], icon: "🏢" },
  { title: "Consulting", items: ["IT Risk Management & Compliance (ISO, NIST, SWIFT CSP)", "Security Awareness Training & Phishing Simulations", "Governance, Risk & Compliance (GRC) Advisory", "Digital Transformation & Cloud Migration Strategy", "Cybersecurity Maturity Assessments"], icon: "🎯" }
];

function ServiceCard({ title, items, icon }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div className="card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
      <button onClick={() => setOpen(!open)} className="w-full text-left">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <h3 className="text-xl font-semibold">{title}</h3>
          </div>
          <span className="text-atlGold">{open ? "–" : "+"}</span>
        </div>
      </button>
      <div className={`mt-4 overflow-hidden transition-all ${open ? "max-h-96" : "max-h-0"}`}>
        <ul className="space-y-2 text-slate-700">
          {items.map((item, idx) => (<li key={idx} className="flex gap-2"><span className="text-atlGold">•</span><span>{item}</span></li>))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="section-title text-center">Our Services</h2>
        <p className="text-center text-slate-600 mt-3">Secure • Reliable • Scalable</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {services.map((s, i) => <ServiceCard key={i} title={s.title} items={s.items} icon={s.icon} />)}
        </div>
      </div>
    </section>
  );
}