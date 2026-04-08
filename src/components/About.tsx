'use client';

import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column - Image Stack */}
          <div className="relative group reveal active">
            <div className="relative aspect-[4/5] w-full max-w-lg mx-auto overflow-hidden shadow-2xl rounded-sm">
              <img 
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" 
                alt="Bhaukali Bites Atmosphere" 
                className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-700" />
            </div>
            
            {/* Decal / Accent Image */}
            <div className="absolute -bottom-10 -right-10 md:-right-20 w-48 md:w-64 aspect-square overflow-hidden shadow-2xl hidden sm:block border-8 border-background z-10">
              <img 
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop" 
                alt="Chef at Work" 
                className="object-cover w-full h-full"
              />
            </div>

            {/* Decorative Gold Frame */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-accent/40" />
          </div>

          {/* Right Column - Text Content */}
          <div className="flex flex-col space-y-12 reveal active transition-all delay-300">
            <div>
              <span className="text-accent font-body tracking-[0.6em] text-[10px] uppercase mb-4 block">
                Since 1995 • Our Story
              </span>
              <h2 className="text-5xl md:text-7xl font-heading text-white leading-[1.1] uppercase tracking-[0.1em]">
                EVERY BITE HAS A <br /> <span className="text-accent italic font-extralight lowercase tracking-normal">story</span>
              </h2>
            </div>
            
            <p className="text-muted-foreground text-sm md:text-base font-body leading-[1.8] max-w-xl tracking-widest uppercase opacity-60">
              Bhaukali Bites began as a small family kitchen with a big vision: to blend traditional flavors with modern luxury. Today, we stand as a beacon of culinary excellence.
            </p>

            <div className="grid grid-cols-2 gap-12 py-10 border-y border-white/5">
              <div className="space-y-3">
                <span className="text-4xl font-heading text-accent">25+</span>
                <p className="text-[10px] font-body tracking-[0.3em] text-muted-foreground uppercase leading-relaxed">
                  Years of <br /> Excellence
                </p>
              </div>
              <div className="space-y-3">
                <span className="text-4xl font-heading text-accent">50+</span>
                <p className="text-[10px] font-body tracking-[0.3em] text-muted-foreground uppercase leading-relaxed">
                  Signature <br /> Dishes
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-8">
              <Link
                href="#menu"
                className="group flex items-center gap-4 text-xs font-bold font-body uppercase tracking-[0.3em] text-white hover:text-accent transition-all animate-pulse"
              >
                <span>Discover Menu</span>
                <div className="w-12 h-[1px] bg-accent group-hover:w-20 transition-all duration-500" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import Link from 'next/link';
export default About;
