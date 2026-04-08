'use client';

import { useState } from 'react';

const MENU_DATA = {
  Starters: [
    { name: 'Fried Mozzarella Sticks', price: '$12.00', desc: 'Marinara sauce, garden herbs', img: 'https://images.unsplash.com/photo-1531749668029-2db88e4276c7?q=80&w=1965&auto=format&fit=crop' },
    { name: 'Spicy Chicken Wings', price: '$15.00', desc: 'Blue cheese sauce, celery, carrot', img: 'https://images.unsplash.com/photo-1684253643886-579c329dcd07?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fFNwaWN5JTIwQ2hpY2tlbiUyMFdpbmdzfGVufDB8fDB8fHww' },
    { name: 'Onion Rings', price: '$10.00', desc: 'Smoked aioli, paprika', img: 'https://images.unsplash.com/photo-1592887777607-670896dcfe87?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG9uaW9uJTIwcmluZ3N8ZW58MHx8MHx8fDA%3D' },
    { name: 'Classic Chili', price: '$14.00', desc: 'Ground beef, bacon, kidney beans', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop' },
  ],
  Mains: [
    { name: 'New York Steak', price: '$42.00', desc: 'Garlic butter, pepper, salt, olive oil', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop' },
    { name: 'Grilled Salmon', price: '$38.00', desc: 'Mixed greens, capers, orange slices', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Pulled Beef Ribs', price: '$35.00', desc: 'BBQ sauce, cheddar, crispy onion', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop' },
    { name: 'Cajun Seabass', price: '$40.00', desc: 'Deep fried baby potatoes, lemon', img: 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=2070&auto=format&fit=crop' },
  ],
  Desserts: [
    { name: 'Strawberry Cheesecake', price: '$14.00', desc: 'Cheesecake, strawberry & lime salad', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Vanilla Bourbon Ice-cream', price: '$12.00', desc: 'Vanilla, bourbon, cookies, chocolate', img: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=1956&auto=format&fit=crop' },
    { name: 'Chocolate S\'mores', price: '$15.00', desc: 'Chocolate chip cookies, marshmallow', img: 'https://images.unsplash.com/photo-1600431521340-491eca880813?q=80&w=2069&auto=format&fit=crop' },
    { name: 'Caramelized Pear', price: '$13.00', desc: 'Oat crumble, vanilla ice-cream', img: 'https://images.unsplash.com/photo-1573098174852-18cec8b9cdc7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fENhcmFtZWxpemVkJTIwUGVhcnxlbnwwfHwwfHx8MA%3D%3D' },
  ],
  Wine: [
    { name: 'Corvo Dal 1824', price: '$85.00', desc: 'Intense, Rich, Spice, Italy', img: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Iconic Champagne', price: '$150.00', desc: 'Stylish, Premium, Iconic, France', img: 'https://images.unsplash.com/photo-1764680200170-6b0203ead893?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEljb25pYyUyMENoYW1wYWduZXxlbnwwfHwwfHx8MA%3D%3D' },
    { name: 'Redcurrant Spice', price: '$75.00', desc: 'Full, Redcurrant, Spice, Chile', img: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2070&auto=format&fit=crop' },
    { name: 'Honeysuckle White', price: '$65.00', desc: 'Clean, Soft, Honeysuckle, Italy', img: 'https://images.unsplash.com/photo-1710001582783-b4180273049a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8SG9uZXlzdWNrbGUlMjBXaGl0ZSUyMHdpbmV8ZW58MHx8MHx8fDA%3D' },
  ],
};

const MenuTab = () => {
  const [activeTab, setActiveTab] = useState('Starters');

  return (
    <section
      id="menu"
      className="py-24 md:py-32 relative bg-fixed bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: 'linear-gradient(rgba(8, 8, 8, 0.9), rgba(8, 8, 8, 0.9)), url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop")' }}
    >
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-24 reveal active">
          <span className="text-accent font-body tracking-[0.6em] text-[10px] uppercase mb-4 block">
            Specialities • Daily Selection
          </span>
          <h2 className="text-5xl md:text-7xl font-heading text-white uppercase tracking-[0.1em] mb-10 leading-tight">
            DISCOVER OUR <br /> <span className="text-accent italic font-extralight lowercase tracking-normal">menus</span>
          </h2>
          <div className="w-24 h-[1px] bg-accent mx-auto mt-8" />
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-16 mb-24 reveal active transition-all delay-300">
          {Object.keys(MENU_DATA).map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`text-[11px] font-body tracking-[0.4em] uppercase transition-all duration-500 relative pb-3 ${activeTab === category ? 'text-accent' : 'text-muted-foreground hover:text-white'
                }`}
            >
              {category}
              <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[1px] bg-accent transition-all duration-500 ${activeTab === category ? 'w-full' : 'w-0'}`} />
            </button>
          ))}
        </div>

        {/* Menu Items Grid - IMAGE CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 reveal active transition-all delay-500 px-4">
          {(MENU_DATA as any)[activeTab].map((item: any, idx: number) => (
            <div
              key={idx}
              className="group flex flex-col bg-background/40 backdrop-blur-md border border-white/5 overflow-hidden hover:border-accent/40 transition-all duration-1000 transform hover:-translate-y-2 rounded-sm"
            >
              {/* Product Image Container */}
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-125 group-hover:rotate-2 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

                {/* Price Tag Overlay */}
                <div className="absolute top-4 right-4 bg-accent/90 text-black px-4 py-1 inline-block text-[10px] font-bold tracking-widest font-body shadow-lg">
                  {item.price}
                </div>
              </div>

              {/* Text Content */}
              <div className="p-8 space-y-4">
                <h4 className="text-xl font-heading text-white group-hover:text-accent transition-colors duration-500 tracking-[0.1em] uppercase">
                  {item.name}
                </h4>
                <div className="w-8 h-[1px] bg-accent opacity-40 group-hover:w-16 transition-all duration-700" />
                <p className="text-muted-foreground font-body text-[10px] tracking-[0.2em] uppercase opacity-50 underline-offset-4 decoration-accent/20 group-hover:opacity-80 transition-opacity">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-24 text-center reveal active transition-all delay-700">
          <button className="group relative px-14 py-4 overflow-hidden border border-white/10 hover:border-accent transition-all duration-700">
            <span className="relative z-10 text-[10px] uppercase font-bold tracking-[0.3em] font-body text-white group-hover:text-black transition-colors duration-500">
              Download Full Catalog
            </span>
            <div className="absolute top-0 left-0 w-0 h-full bg-accent group-hover:w-full transition-all duration-700 -z-0" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuTab;
