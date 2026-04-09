'use client';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen min-h-175 flex items-center justify-center overflow-hidden">
      {/* Background with parallax effect simulation */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 transform scale-105"
        style={{
          backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("https://images.unsplash.com/photo-1570560258879-af7f8e1447ac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fHJlc3RhdXJhbnR8ZW58MHx8MHx8fDA%3D")',
        }}
      />

      <div className="container relative z-10 mx-auto px-6 text-center">
        {/* Animated Reveal Container */}
        <div className="flex flex-col items-center justify-center space-y-12">
          <div className="reveal active flex flex-col items-center">
            {/* <span className="block text-accent font-body tracking-[1em] text-xs md:text-sm uppercase mb-6 animate-fadeIn">
              Est. 1995 • New York
            </span> */}
            <h1 className="text-6xl md:text-9xl lg:text-[10rem] font-bold font-heading text-white tracking-[0.2em] uppercase leading-none mb-10 animate-slideUp">
              BHAUKALI <br /> <span className="text-accent italic font-extralight opacity-80 tracking-normal lower transform -translate-y-4 inline-block">Bites</span>
            </h1>
            <p className="max-w-2xl mx-auto text-muted-foreground text-sm md:text-lg font-body leading-relaxed tracking-[0.2em] uppercase opacity-60 animate-fadeIn">
              Crafting culinary excellence since 1995.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 mt-12 reveal active transition-all delay-500">
            <a
              href="#menu"
              className="px-14 py-4 bg-accent text-black hover:bg-white hover:text-black transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold font-body"
            >
              Explore Menu
            </a>
            <a
              href="#reservation"
              className="px-14 py-4 bg-transparent text-white border border-white/10 hover:border-accent hover:text-accent transition-all duration-700 uppercase tracking-[0.3em] text-[10px] font-bold font-body"
            >
              Book A Table
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40 hover:opacity-100 transition-opacity duration-500 cursor-pointer">
        <span className="text-[10px] font-body tracking-[0.5em] text-white uppercase mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
