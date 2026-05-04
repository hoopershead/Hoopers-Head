/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Send, MapPin, Zap, Package, Menu, X, ArrowRight } from 'lucide-react';

// --- LOGO COMPONENT ---
const HHLogo = ({ variant = 'primary', className = '' }: { variant?: 'primary' | 'reversed' | 'cream' | 'outline', className?: string }) => {
  const colors = {
    primary: { circle: '#E85D04', text: '#F4F0E8', bg: 'transparent' },
    reversed: { circle: '#080808', text: '#080808', bg: '#E85D04' },
    cream: { circle: '#F4F0E8', text: '#F4F0E8', bg: 'transparent' },
    outline: { circle: '#E85D04', text: '#E85D04', bg: 'transparent', isOutline: true }
  };

  const c = colors[variant];

  return (
    <div className={`relative ${className}`} style={{ backgroundColor: variant === 'reversed' ? c.bg : 'transparent', padding: variant === 'reversed' ? '4px' : '0' }}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Broken Circle with Arrow */}
        <path
          d="M 30 85 A 40 40 0 1 1 20 70 L 5 75 L 15 60 A 40 40 0 0 1 30 85"
          fill="none"
          stroke={c.circle}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill={c.text}
          className="font-anton"
          style={{ fontSize: '32px', letterSpacing: '2px' }}
        >
          HH
        </text>
      </svg>
    </div>
  );
};

// --- NAV SECTION ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Brand', href: '#brand' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Vision', href: '#vision' },
    { name: 'Order', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-black/80 backdrop-blur-md border-b border-brand-border py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <HHLogo className="w-10 h-10 transition-transform group-hover:scale-110" />
          <span className="font-anton text-2xl uppercase tracking-wider hidden sm:block">Hoopers' Head</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-cream/60 hover:text-brand-orange transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            className="px-5 py-2 border border-brand-cream/20 hover:border-brand-orange hover:text-brand-orange transition-all font-mono text-[9px] uppercase tracking-widest"
          >
            Follow the Journey
          </a>
          <a 
            href="#contact" 
            className="px-5 py-2 bg-brand-orange hover:bg-brand-orange-dark text-brand-black transition-all font-mono text-[9px] uppercase tracking-widest font-bold"
          >
            Order for Your Club
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-cream" onClick={() => setMobileNavOpen(true)}>
          <Menu />
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-black z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <HHLogo className="w-10 h-10" />
              <button onClick={() => setMobileNavOpen(false)}><X size={32} /></button>
            </div>
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileNavOpen(false)}
                  className="font-anton text-5xl uppercase hover:text-brand-orange transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="mt-auto flex flex-col gap-4">
              <a href="#contact" onClick={() => setMobileNavOpen(false)} className="w-full py-4 bg-brand-orange text-brand-black font-anton text-center uppercase text-xl">Order for Your Club</a>
              <a href="#" className="w-full py-4 border border-brand-cream/20 text-center font-anton uppercase text-xl">Instagram</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// --- HERO SECTION ---
const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col justify-end overflow-hidden bg-brand-black">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Court Illustration */}
        <svg viewBox="0 0 1000 600" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] opacity-[0.07] stroke-brand-cream fill-none" style={{ transform: 'translate(-50%, -50%) skewX(-20deg) rotateX(45deg)' }}>
          <rect x="50" y="50" width="900" height="500" strokeWidth="2" />
          <circle cx="500" cy="300" r="80" strokeWidth="2" />
          <path d="M 50 300 L 950 300" strokeWidth="2" />
          <path d="M 50 150 L 250 150 L 250 450 L 50 450" strokeWidth="2" />
          <path d="M 950 150 L 750 150 L 750 450 L 950 450" strokeWidth="2" />
          <path d="M 250 100 A 300 300 0 0 1 250 500" strokeWidth="2" />
          <path d="M 750 100 A 300 300 0 0 0 750 500" strokeWidth="2" />
        </svg>

        {/* Large HH Background */}
        <div className="absolute top-1/2 right-[-5%] -translate-y-1/2 flex flex-col items-end opacity-[0.04]">
          <span className="font-anton text-[40vw] leading-none text-brand-orange">HH</span>
        </div>

        {/* Orange Glow */}
        <motion.div 
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-brand-orange rounded-full blur-[150px]"
        />
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-6 pb-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-orange">
            Groningen, Netherlands · Est. 2026
          </span>
        </motion.div>

        <motion.h1 
          className="font-anton text-[clamp(72px,13vw,180px)] leading-[0.85] uppercase flex flex-col"
        >
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="text-brand-cream">Hoopers'</motion.span>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="text-brand-orange">Head</motion.span>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-outline">Culture</motion.span>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-8 flex flex-col md:flex-row md:items-end gap-12"
        >
          <p className="max-w-[400px] text-brand-muted text-sm leading-relaxed">
            Premium custom caps for Dutch basketball clubs. Built by a hooper, for hoopers. 
            From a single press to the Netherlands' first basketball destination — one cap at a time.
          </p>
          <div className="flex gap-4">
            <a href="#contact" className="px-8 py-4 bg-brand-orange hover:bg-brand-orange-dark text-brand-black transition-all font-anton uppercase text-lg">Order for Your Club</a>
            <a href="#" className="px-8 py-4 border border-brand-cream/20 hover:border-brand-orange transition-all font-anton uppercase text-lg">Follow the Journey</a>
          </div>
        </motion.div>
      </div>

      {/* Ticker */}
      <div className="w-full bg-brand-orange py-3 overflow-hidden border-t border-brand-black">
        <div className="animate-ticker flex whitespace-nowrap">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-8 px-4 font-anton text-brand-black uppercase text-xl">
              <span>Custom Caps</span><span className="opacity-30">/</span>
              <span>Dutch Basketball</span><span className="opacity-30">/</span>
              <span>5-Day Delivery</span><span className="opacity-30">/</span>
              <span>Club Orders Welcome</span><span className="opacity-30">/</span>
              <span>The Next Play Is Coming</span><span className="opacity-30">/</span>
              <span>Groningen</span><span className="opacity-30">/</span>
              <span>Built For Hoopers</span><span className="opacity-30">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- BRAND SECTION ---
const BrandSection = () => {
  return (
    <section id="brand" className="bg-brand-black-alt border-y border-brand-border">
      <div className="grid md:grid-cols-2">
        {/* Left: Logo Showcase */}
        <div className="p-12 md:p-24 border-b md:border-b-0 md:border-r border-brand-border">
          <div className="flex flex-col gap-16">
            <div className="grid grid-cols-2 gap-12 items-end">
              <div className="flex flex-col gap-4 group">
                <HHLogo variant="primary" className="w-32 h-32 transition-all group-hover:scale-105 active:scale-95" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Primary Mark</span>
              </div>
              <div className="flex flex-col gap-4 group">
                <div className="bg-brand-orange p-4 w-32 h-32 flex items-center justify-center">
                   <HHLogo variant="reversed" className="w-24 h-24 transition-all group-hover:scale-105" />
                </div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Reversed</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-8 items-end">
              <div className="flex flex-col gap-3 group">
                <HHLogo variant="cream" className="w-16 h-16 transition-all group-hover:scale-110" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Cream Cap</span>
              </div>
              <div className="flex flex-col gap-3">
                <HHLogo variant="outline" className="w-16 h-16" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Outline</span>
              </div>
              <div className="flex flex-col gap-3">
                <HHLogo variant="primary" className="w-8 h-8" />
                <span className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Small Scale</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Brand Explanation */}
        <div className="p-12 md:p-24 flex flex-col justify-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-orange mb-4">The Mark</span>
          <h2 className="font-anton text-6xl uppercase mb-8">The HH Logo</h2>
          
          <div className="flex flex-col gap-10">
            {[
              { 
                title: "The Arrow", 
                content: "The circle doesn't close — it breaks into an arrow, then rejoins. That's the brand's entire philosophy: the next play is always coming. Score or miss, the game moves forward. So do you." 
              },
              { 
                title: "HH — Hoopers' Head", 
                content: "The double-H reads as a word mark, a monogram, and a symbol simultaneously. On a cap brim, a shop sign, or the side of a building — it works at every scale without losing identity." 
              },
              { 
                title: "Black & Fire Orange", 
                content: "The color of the ball. The color of the rim. The color of every gym where basketball is played. Orange doesn't need an explanation in this sport." 
              }
            ].map((card) => (
              <div key={card.title} className="pl-6 border-l-2 border-brand-orange bg-brand-orange/5 p-6 transition-colors hover:bg-brand-orange/10">
                <h3 className="font-anton text-xl uppercase mb-3 text-brand-cream">{card.title}</h3>
                <p className="text-brand-muted text-sm leading-relaxed">{card.content}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- PILLARS SECTION ---
const PillarsSection = () => {
  const pillars = [
    { 
      id: '01', 
      icon: '🎯', 
      title: 'Basketball Only', 
      content: "We don't do football, volleyball, or padel. We do basketball. That focus means every cap, every design, every decision is made by someone who lives the game — not a general print shop trying to cover every sport." 
    },
    { 
      id: '02', 
      icon: '⚡', 
      title: '5-Day Delivery', 
      content: "Online platforms take 2–4 weeks. We deliver locally in 5 working days. Order Monday, wear Saturday. That's our standard — not a premium add-on. Clubs run on tight schedules, and so do we." 
    },
    { 
      id: '03', 
      icon: '👒', 
      title: 'Above-Average Quality', 
      content: "We start with better-than-standard blank caps — structured, durable, wearable beyond game day. Then we press with precision. Your players should be proud to wear it, not just tolerating the logo placement." 
    }
  ];

  return (
    <section className="bg-brand-black py-24">
      <div className="max-w-7xl mx-auto px-6">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-orange mb-4 block">What We Do</span>
        <h2 className="font-anton text-6xl uppercase mb-16">Built <span className="text-brand-orange">Different</span></h2>
        
        <div className="grid md:grid-cols-3 gap-1 bg-brand-border h-full">
          {pillars.map((pillar) => (
            <div key={pillar.id} className="bg-brand-black-alt p-12 relative group transition-all">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-brand-orange scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <span className="font-anton text-8xl text-brand-orange/10 absolute top-8 right-8 leading-none select-none">{pillar.id}</span>
              <div className="text-4xl mb-8">{pillar.icon}</div>
              <h3 className="font-anton text-2xl uppercase mb-6 group-hover:text-brand-orange transition-colors">{pillar.title}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{pillar.content}</p>
              <div className="mt-8 h-[1px] w-0 bg-brand-orange group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- PHILOSOPHY SECTION ---
const PhilosophySection = () => {
  return (
    <section id="philosophy" className="bg-brand-orange py-32 relative overflow-hidden">
      <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 font-anton text-[500px] leading-none text-brand-black/5 select-none pointer-events-none">
        ›
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-24">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-black/40 mb-4 block">The Mindset</span>
          <h2 className="font-anton text-[clamp(48px,8vw,96px)] leading-[0.9] text-brand-black uppercase mb-8">
            The Next <br /> Play Is <br /> Coming.
          </h2>
          <p className="text-brand-black text-lg font-medium leading-relaxed max-w-[440px]">
            It's not just a tagline. It's the reason the arrow in our logo never fully closes. 
            In basketball — and in building something — you don't stop to admire or mourn. 
            You reset. You run the next play.
          </p>
        </div>

        <div className="flex flex-col">
          {[
            { tag: "You score", content: "Good. Get back on defense. The next play is coming." },
            { tag: "You miss", content: "Shake it off. Box out. The next play is coming." },
            { tag: "You land your first club client", content: "Deliver perfectly. Then find the next one. The next play is coming." },
            { tag: "You open the Center", content: "Fill the courts. Build the community. The next play is always coming." }
          ].map((item, i) => (
            <div key={i} className="py-8 border-t border-brand-black/20 flex gap-6 group">
              <span className="font-anton text-3xl text-brand-black/20 mt-1">›</span>
              <div>
                <h4 className="font-anton text-2xl text-brand-black uppercase mb-2">{item.tag}</h4>
                <p className="text-brand-black/60 text-base">{item.content}</p>
              </div>
            </div>
          ))}
          <div className="border-t border-brand-black/20" />
        </div>
      </div>
    </section>
  );
};

// --- VISION SECTION ---
const VisionSection = () => {
  const years = [
    { year: "2026", tag: "Now", title: "The Press", content: "Custom caps for Dutch basketball clubs. Premium blanks, in-house pressing, 5-day local delivery. Building the client base one club at a time, starting in Groningen." },
    { year: "2028", tag: "Next", title: "The Brand", content: "A registered Hoopers' Head brand with a webshop, retail presence, and a national Dutch basketball club network. The name coaches say first when they need caps." },
    { year: "2031", tag: "Building", title: "The Store", content: "A dedicated basketball retail store in Groningen — our own pressed caps alongside licensed Nike, Jordan, Adidas, and Under Armour product." },
    { year: "2033", tag: "Scaling", title: "The Courts", content: "Three full-size courts available for hourly rental to clubs, youth teams, schools, and events. The home court for basketball in the north of the Netherlands." },
    { year: "2035", tag: "Arriving", title: "The Lounge", content: "NBA-inspired American food and culture. Gatorade, wings, loaded fries. Court-view seating. A destination even when you're not playing." },
    { year: "2036", tag: "The Goal", title: "Hoopers' Head Home", content: "The complete basketball center — courts, shop, lounge, academy. The cultural home of Dutch basketball. Built from one cap press in Groningen.", special: true }
  ];

  return (
    <section id="vision" className="bg-brand-black py-24 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-orange mb-4 block">The Roadmap</span>
          <h2 className="font-anton text-6xl uppercase text-brand-cream">10-Year <span className="text-brand-orange">Vision</span></h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border">
          {years.map((y) => (
            <div key={y.year} className={`p-10 relative group ${y.special ? 'bg-[#0F0F0F]' : 'bg-brand-black-alt'}`}>
              <div className="flex items-center justify-between mb-8">
                <span className="font-anton text-5xl text-brand-orange">{y.year}</span>
                <span className="font-mono text-[9px] uppercase px-3 py-1 bg-brand-orange/10 text-brand-orange rounded-full border border-brand-orange/20">{y.tag}</span>
              </div>
              <h3 className="font-anton text-2xl uppercase text-brand-cream mb-4">{y.title}</h3>
              <p className="text-brand-muted text-xs leading-relaxed lowercase mb-8">{y.content}</p>
              
              <div className="absolute bottom-0 left-0 w-full h-[3px] opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-brand-orange to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- CONTACT SECTION ---
const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-brand-black border border-brand-orange p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
      >
        <div className="w-16 h-16 bg-brand-orange rounded-full flex items-center justify-center text-brand-black mb-6">
          <Send size={32} />
        </div>
        <h3 className="font-anton text-4xl uppercase text-brand-orange mb-4">Request Sent</h3>
        <p className="text-brand-cream/60 max-w-[300px]">Thanks! We'll be in touch within 24 hours to discuss your club's custom caps.</p>
        <button onClick={() => setSubmitted(false)} className="mt-8 font-mono text-[10px] uppercase text-brand-orange underline">Send another request</button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Your Name</label>
          <input required type="text" className="bg-brand-black border border-brand-border/50 p-4 focus:border-brand-orange outline-none transition-colors text-brand-cream" />
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Club Name</label>
          <input required type="text" className="bg-brand-black border border-brand-border/50 p-4 focus:border-brand-orange outline-none transition-colors text-brand-cream" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Email Address</label>
        <input required type="email" className="bg-brand-black border border-brand-border/50 p-4 focus:border-brand-orange outline-none transition-colors text-brand-cream" />
      </div>
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="flex flex-col gap-2">
          <label className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Number of Caps</label>
          <select className="bg-brand-black border border-brand-border/50 p-4 focus:border-brand-orange outline-none transition-colors text-brand-cream appearance-none">
            <option>10–20</option>
            <option>21–50</option>
            <option>51–100</option>
            <option>100+</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Do You Have a Logo?</label>
          <select className="bg-brand-black border border-brand-border/50 p-4 focus:border-brand-orange outline-none transition-colors text-brand-cream appearance-none">
            <option>Yes – I'll send files</option>
            <option>Partially – needs work</option>
            <option>No – need design help</option>
          </select>
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <label className="font-mono text-[9px] uppercase tracking-widest text-brand-muted">Tell Us About Your Order</label>
        <textarea required className="bg-brand-black border border-brand-border/50 p-4 focus:border-brand-orange outline-none transition-colors text-brand-cream min-h-[120px] resize-y" />
      </div>
      <button type="submit" className="w-full py-5 bg-brand-orange hover:bg-brand-orange-dark text-brand-black font-anton uppercase text-xl tracking-wider transition-all flex items-center justify-center gap-3">
        Send Order Request <ArrowRight size={20} />
      </button>
    </form>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="bg-brand-black-alt py-24 border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-brand-orange mb-4 block">Get In Touch</span>
          <h2 className="font-anton text-6xl uppercase text-brand-cream mb-8">Order for Your <span className="text-brand-orange">Club</span></h2>
          <p className="text-brand-muted text-sm leading-relaxed mb-12 max-w-[480px]">
            We work directly with Dutch basketball clubs of all sizes — from youth teams to eredivisie level. 
            Minimum order: 10 caps. Turnaround: 5 working days. Every order includes design consultation.
          </p>

          <div className="flex flex-col gap-8 mb-16">
            {[
              { icon: <MapPin className="text-brand-orange" />, label: "Based In", value: "Groningen, Netherlands" },
              { icon: <Zap className="text-brand-orange" />, label: "Response Time", value: "Within 24 hours" },
              { icon: <Package className="text-brand-orange" />, label: "Minimum Order", value: "10 caps" }
            ].map((detail, i) => (
              <div key={i} className="flex items-center gap-5">
                <div className="w-12 h-12 bg-brand-black border border-brand-border/50 flex items-center justify-center">
                  {detail.icon}
                </div>
                <div>
                  <span className="font-mono text-[9px] uppercase text-brand-muted block">{detail.label}</span>
                  <span className="font-anton text-lg tracking-wide uppercase">{detail.value}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-12 border-t border-brand-border">
            <h4 className="font-anton text-2xl text-brand-orange uppercase mb-4">Follow the Journey</h4>
            <p className="text-brand-muted text-xs lowercase mb-8">Your son's Donar story. Cap reveals. Club deliveries. Behind the press.</p>
            <div className="flex gap-4">
              <a href="#" className="flex-1 py-4 border border-brand-border hover:border-brand-orange hover:text-brand-orange transition-all text-center font-anton uppercase">Instagram →</a>
              <a href="#" className="flex-1 py-4 border border-brand-border hover:border-brand-orange hover:text-brand-orange transition-all text-center font-anton uppercase">TikTok →</a>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

// --- FOOTER ---
const Footer = () => {
  return (
    <footer className="bg-brand-black py-16 border-t border-brand-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12 relative z-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <HHLogo className="w-8 h-8" />
            <span className="font-anton text-xl uppercase tracking-wider">Hoopers' Head</span>
          </div>
          <p className="font-mono text-[9px] text-brand-muted uppercase tracking-widest leading-loose">
            The Next Play Is Coming · <br />
            Groningen, NL · Est. 2026
          </p>
        </div>

        <div className="flex flex-col md:items-center gap-6">
          <div className="flex gap-6">
            {['Brand', 'Philosophy', 'Vision', 'Order'].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="font-mono text-[9px] uppercase text-brand-muted hover:text-brand-orange transition-colors">{link}</a>
            ))}
          </div>
          <p className="font-mono text-[9px] text-brand-muted uppercase">© 2026 Hoopers' Head. All rights reserved.</p>
        </div>

        <div className="flex justify-start md:justify-end gap-3">
          {['IG', 'TK', 'WA'].map((social) => (
            <a key={social} href="#" className="w-10 h-10 border border-brand-border hover:border-brand-orange text-brand-muted hover:text-brand-orange transition-all flex items-center justify-center font-anton text-xs uppercase px-2">
              {social}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

// --- MAIN APP ---
export default function App() {
  return (
    <div className="relative selection:bg-brand-orange selection:text-brand-black">
      <div className="grain-overlay" />
      <Navbar />
      <main>
        <Hero />
        <BrandSection />
        <PillarsSection />
        <PhilosophySection />
        <VisionSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
