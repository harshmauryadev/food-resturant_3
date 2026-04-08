'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="group">
          <div className="flex flex-col">
            <span className="text-3xl font-heading font-bold tracking-[0.2em] text-white group-hover:text-accent transition-colors">
              BHAUKALI
            </span>
            <span className="text-xs font-body tracking-[0.5em] text-accent mt-[-4px] uppercase">
              Bites & Dining
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          {['Home', 'About', 'Menu', 'Gallery', 'Contact'].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="group relative text-[11px] font-body tracking-[0.3em] uppercase text-white hover:text-accent transition-all duration-300"
            >
              {item}
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
          ))}
          <Link
            href="#reservation"
            className="px-10 py-3.5 bg-accent text-black hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-[0.2em] text-[10px] font-bold font-body"
          >
            Reservation
          </Link>
        </div>

        {/* Mobile Menu Icon (Simple version) */}
        <div className="md:hidden text-white cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-8 h-8"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
