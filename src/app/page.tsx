'use client';

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuTab from "@/components/MenuTab";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Specialty Banner / CTA */}
      <section className="py-32 bg-fixed bg-cover bg-center relative" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url("https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop")' }}>
        <div className="container mx-auto px-6 text-center reveal active">
          <span className="text-accent font-body tracking-[0.6em] text-[10px] uppercase mb-6 block">Address of Taste</span>
          <h2 className="text-5xl md:text-7xl font-heading text-white uppercase tracking-[0.1em] mb-10 leading-tight">
            Experience Culinary <br /> <span className="text-accent italic font-extralight lowercase tracking-normal">perfection</span>
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-sm mb-14 tracking-[0.2em] uppercase opacity-60 font-body">
            From farm-to-table ingredients to world-class plating.
          </p>
          <Link  href="#reservation" className="px-14 py-4 bg-accent text-black hover:bg-white hover:text-black transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold font-body">
            Book Your Table
          </Link>
        </div>
      </section>

      {/* Menu Section */}
      <MenuTab />

      {/* Chef / Team Section (Brief) */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Raphael Moss', role: 'Executive Head Chef', img: 'https://images.unsplash.com/photo-1654922207993-2952fec328ae?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNoZWZ8ZW58MHx8MHx8fDA%3D' },
              { name: 'Martha Martin', role: 'Executive Chef', img: 'https://plus.unsplash.com/premium_photo-1661778091956-15dbe6e47442?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hlZnxlbnwwfHwwfHx8MA%3D%3D' },
              { name: 'Robert Dan', role: 'Group Head Chef', img: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNoZWZ8ZW58MHx8MHx8fDA%3D' },
            ].map((chef, idx) => (
              <div key={idx} className="group flex flex-col items-center space-y-6 reveal active">
                <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-accent/20 group-hover:border-accent transition-all duration-500">
                  <img src={chef.img} alt={chef.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xl font-heading text-white tracking-widest uppercase">{chef.name}</h4>
                  <p className="text-accent text-xs font-body tracking-widest uppercase">{chef.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-32 bg-fixed bg-cover bg-center bg-no-repeat relative" style={{ backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop")' }}>
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-4xl mx-auto bg-background/40 backdrop-blur-xl p-12 md:p-24 shadow-2xl border border-white/5 reveal active">
            <div className="text-center mb-16">
              <span className="text-accent font-body tracking-[0.6em] text-[10px] uppercase mb-4 block">Reservation</span>
              <h2 className="text-5xl md:text-6xl font-heading text-white uppercase tracking-[0.11em] leading-tight">
                BOOK A <span className="text-accent italic font-extralight lowercase tracking-normal">table</span>
              </h2>
              <div className="w-16 h-[1px] bg-accent/30 mx-auto mt-8" />
            </div>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <input type="text" placeholder="Your Name" className="bg-transparent border-b border-white/10 py-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-all uppercase tracking-widest text-[11px]" />
              <input type="email" placeholder="Email Address" className="bg-transparent border-b border-white/10 py-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-all uppercase tracking-widest text-[11px]" />
              <input type="date" className="bg-transparent border-b border-white/10 py-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-all uppercase tracking-widest text-[11px]" />
              <select className="bg-transparent border-b border-white/10 py-4 text-sm text-muted-foreground focus:outline-none focus:border-accent transition-all uppercase tracking-widest text-[11px]">
                <option className="bg-[#111]">1 Person</option>
                <option className="bg-[#111]">2 Persons</option>
                <option className="bg-[#111]">3 Persons</option>
                <option className="bg-[#111]">4+ Persons</option>
              </select>
              <textarea placeholder="Special Request" className="md:col-span-2 bg-transparent border-b border-white/10 py-4 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-all h-24 uppercase tracking-widest text-[11px]" />
              <div className="md:col-span-2 text-center mt-12">
                <button type="submit" className="px-16 py-4 bg-accent text-black hover:bg-white hover:text-black transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold font-body w-full md:w-auto">
                  Confirm Reservation
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
