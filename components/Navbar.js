"use client";
export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        <a href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt="ATL Technology" className="h-9 w-9 rounded-md" />
          <span className="font-semibold text-slate-900">ATL Technology</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-slate-700">
          <li><a href="#about" className="hover:text-atlNavy">About</a></li>
          <li><a href="#services" className="hover:text-atlNavy">Services</a></li>
          <li><a href="#contact" className="hover:text-atlNavy">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}