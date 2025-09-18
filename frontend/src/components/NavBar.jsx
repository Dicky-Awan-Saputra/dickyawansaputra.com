import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

const AVATAR = "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=120&auto=format&fit=crop";

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-x-0 top-4 z-50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative">
          <nav
            className={`backdrop-blur supports-[backdrop-filter]:bg-white/50 ${
              isScrolled ? 'shadow-lg shadow-black/5' : ''
            } flex items-center justify-between rounded-2xl border border-white/30 bg-white/60 p-2 transition-all duration-300`}
          >
            {/* Left: Brand */}
            <a href="#home" className="flex items-center gap-3 px-3 py-2">
              <img src={AVATAR} className="h-10 w-10 rounded-full object-cover" alt="avatar" />
              <span className="text-lg font-semibold text-neutral-900">Dicky Awan Saputra</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-2 md:flex">
              {[
                { href: '#works', label: 'Works' },
                { href: '#about', label: 'About' },
                { href: '#services', label: 'Services' },
                { href: '#contact', label: 'Contact' },
              ].map((l) => (
                <a key={l.href} href={l.href} className="group relative rounded-2xl px-4 py-2 text-[17px] font-medium text-neutral-900">
                  <span className="absolute inset-0 -z-10 rounded-2xl bg-neutral-300/60 opacity-0 transition duration-300 group-hover:opacity-100" />
                  <span className="relative z-10">{l.label}</span>
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 px-5 py-3 text-white hover:bg-neutral-800"
              >
                <span>Let's talk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden px-2">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="rounded-xl p-2 text-neutral-800 hover:bg-black/5"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </nav>

          {/* Badge Available for freelance */}
          <div className="pointer-events-none absolute -bottom-10 left-3 hidden md:block">
            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/30 bg-white/60 px-4 py-2 text-[15px] font-medium text-neutral-800 backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              <span>Available for freelance</span>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-2 rounded-2xl border border-white/30 bg-white/80 p-3 backdrop-blur shadow-lg">
            <div className="flex flex-col gap-3">
              <a href="#works" className="rounded-xl px-3 py-2 hover:bg-black/5">Works</a>
              <a href="#about" className="rounded-xl px-3 py-2 hover:bg-black/5">About</a>
              <a href="#services" className="rounded-xl px-3 py-2 hover:bg-black/5">Services</a>
              <a href="#contact" className="rounded-xl px-3 py-2 hover:bg-black/5">Contact</a>
              <a href="#contact" className="mt-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-neutral-900 px-4 py-3 text-white hover:bg-neutral-800">
                <span>Let's talk</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBar;
