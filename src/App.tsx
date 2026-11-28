/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Trees,
  Waves,
  Compass,
  Hexagon,
  ArrowRight,
  MapPin,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import { ResortMap, VILLA_LOCATIONS } from './components/ResortMap';

import HERO_IMAGE from './assets/images/hero_valley_canyon_1779094611498.png';
import VILLA_IMAGE from './assets/images/luxury_villa_exterior_1779094627976.png';
import HERITAGE_IMAGE from './assets/images/stecci_heritage_forest_1779094647746.png';
import BOTANICAL_IMAGE from './assets/images/botanical_river_shore_1779094664320.png';

export default function App() {
  const heroSectionRef = useRef<HTMLElement>(null);
  const [selectedVillaId, setSelectedVillaId] = useState<number | null>(1);

  const { scrollYProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <div className="relative w-full min-h-screen bg-zinc-950 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-8 md:px-12 backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-2">
          <Hexagon className="text-emerald-400 w-8 h-8 rotate-12" />
          <span className="font-display font-medium text-lg tracking-widest uppercase">Botanica</span>
        </div>
        <div className="hidden md:flex gap-12 text-xs font-display tracking-widest uppercase text-white/60">
          <a href="#villas" className="hover:text-emerald-400 transition-colors">Eight Villas</a>
          <a href="#reserve" className="hover:text-emerald-400 transition-colors">Botanical Reserve</a>
          <a href="#heritage" className="hover:text-emerald-400 transition-colors">Heritage</a>
          <a href="#location" className="hover:text-emerald-400 transition-colors">Location</a>
        </div>
        <a
          href="#location"
          className="bg-emerald-500 hover:bg-emerald-400 text-black px-6 py-2 text-xs font-display font-bold uppercase tracking-widest transition-all"
        >
          Enquire
        </a>
      </nav>

      {/* Hero Section */}
      <section ref={heroSectionRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0 z-0"
        >
          <img
            src={HERO_IMAGE}
            alt="Glavaticevo Canyon"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-zinc-950" />
        </motion.div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-emerald-400 font-display text-xs tracking-[0.4em] uppercase mb-6"
          >
            Zadruga Kostajnica • Konjic
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold leading-none mb-8 tracking-tighter"
          >
            Botanica <br />
            <span className="italic font-light text-white/50">Glavaticevo</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed"
          >
            An ultra-luxury sanctuary of eight architectural masterpieces woven into the raw, untouched floral biodiversity of the Upper Neretva Canyon.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/30"
        >
          <span className="text-[10px] uppercase tracking-widest font-display">Descend into nature</span>
          <div className="w-px h-16 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* Intro Stats */}
      <section className="py-24 px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 bg-zinc-950/50">
        <StatCard
          icon={<Compass className="w-6 h-6 text-emerald-400" />}
          title="Total Seclusion"
          description="Only eight private villas across a massive botanical nature reserve."
        />
        <StatCard
          icon={<Waves className="w-6 h-6 text-emerald-400" />}
          title="Emerald Waters"
          description="Direct private access to the pristine shores of the Upper Neretva River."
        />
        <StatCard
          icon={<Trees className="w-6 h-6 text-emerald-400" />}
          title="Living Park"
          description="A biodiversity sanctuary with diverse alpine and Mediterranean flora."
        />
      </section>

      {/* The Eight Villas */}
      <section id="villas" className="py-32 px-6 md:px-24">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 relative">
            <img
              src={VILLA_IMAGE}
              alt="Villa Exterior"
              className="w-full aspect-[4/5] object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700 rounded-sm"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-emerald-500/30 -z-10 hidden md:block" />
          </div>
          <div className="w-full md:w-1/2">
            <h2 className="text-emerald-400 font-display text-xs tracking-widest uppercase mb-4">Architecture</h2>
            <h3 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">Total Eight Villas. <br /> Total Integration.</h3>
            <p className="text-white/60 mb-10 text-lg font-light leading-relaxed">
              Each villa is a bespoke rendering of luxury, blending local stone and floor-to-ceiling glass to dissolve the boundary between living space and the Upper Canyon wilderness. Designed to leave a zero-footprint while offering maximum sensory immersion.
            </p>
            <ul className="space-y-6">
              <VillaFeature icon={<Hexagon className="w-4 h-4" />} text="Private Edge Infinity Pools" />
              <VillaFeature icon={<Hexagon className="w-4 h-4" />} text="Canyon-View Master Sanctuaries" />
              <VillaFeature icon={<Hexagon className="w-4 h-4" />} text="Native Stone & Bio-materials" />
            </ul>
            <a
              href="#location"
              className="mt-12 inline-flex group items-center gap-4 text-emerald-400 font-display text-sm tracking-widest uppercase"
            >
              View Masterplan <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* Botanical Section */}
      <section id="reserve" className="py-32 bg-forest-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-emerald-950/20 blur-3xl rounded-full" />
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h3 className="text-5xl font-serif mb-8 leading-tight">A Massive, Untouched <br /> Botanical Reserve.</h3>
            <p className="text-white/70 text-lg mb-12 font-light">
              Glavaticevo is celebrated for its deep gorges and pristine pine forests. As a resident, you are no longer a visitor; you are a guardian of raw floral biodiversity where Mediterranean and Alpine life converge.
            </p>
            <div className="grid grid-cols-2 gap-8 text-white/50 text-xs font-display tracking-widest uppercase">
              <div className="p-6 luxury-glass rounded">
                <span className="block text-emerald-400 text-2xl font-serif mb-2">Pristine</span>
                Pine Forests
              </div>
              <div className="p-6 luxury-glass rounded">
                <span className="block text-emerald-400 text-2xl font-serif mb-2">Wild</span>
                Mountain Flowers
              </div>
            </div>
          </div>
          <div className="aspect-square relative flex items-center justify-center">
            <img
              src={BOTANICAL_IMAGE}
              alt="Botanical detail"
              className="w-full h-full object-cover rounded-full p-4 border border-white/10"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-emerald-400 font-display text-xs tracking-widest uppercase mb-4">Medieval Roots</h2>
          <h3 className="text-5xl font-serif leading-tight">Mysterious Heritage</h3>
        </div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/3">
            <h4 className="text-2xl font-serif mb-6 text-emerald-100">Ancient Stećci</h4>
            <p className="text-white/60 font-light leading-relaxed italic">
              "Scattered throughout the forests and clearings, these medieval tombstones stand as silent sentinels, echoing a past as deep as the canyons themselves."
            </p>
          </div>
          <div className="w-full md:w-2/3">
            <img
              src={HERITAGE_IMAGE}
              alt="Heritage stones"
              className="w-full aspect-video object-cover rounded shadow-2xl grayscale contrast-125"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section id="location" className="py-32 bg-zinc-950">
        <div className="px-6 md:px-12 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1">
            <h3 className="text-4xl font-serif mb-6">Real Location Rendering</h3>
            <p className="text-white/50 mb-8 font-light">
              Strategically positioned in the heart of the Glavaticevo Valley, overlooking the Lower Canyons. Accessible, yet perfectly secluded.
            </p>
            <div className="space-y-4 mb-10">
              <LocationItem label="Arrival" value="Konjic - 30 min" />
              <LocationItem label="Nature" value="Neretva River Canyon" />
              <LocationItem label="Type" value="Zadruga Kostajnica Park" />
            </div>

            <div>
              <p className="text-[10px] font-display tracking-widest uppercase text-white/40 mb-3">
                Select Villa Site
              </p>
              <div className="grid grid-cols-2 gap-2">
                {VILLA_LOCATIONS.map((villa) => (
                  <button
                    key={villa.id}
                    type="button"
                    onClick={() => setSelectedVillaId(villa.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded text-left text-xs transition-colors border cursor-pointer ${
                      selectedVillaId === villa.id
                        ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                        : 'bg-white/[0.02] border-white/10 text-white/60 hover:text-white hover:border-white/25'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                    <span className="truncate">{villa.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 h-[600px] w-full bg-zinc-900 rounded relative overflow-hidden ring-1 ring-white/10">
            <ResortMap
              selectedVillaId={selectedVillaId}
              onSelectVilla={setSelectedVillaId}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-zinc-950">
        <div className="px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Hexagon className="text-emerald-400 w-6 h-6 rotate-12" />
              <span className="font-display font-medium text-lg tracking-widest uppercase">Botanica</span>
            </div>
            <p className="text-white/40 max-w-sm mb-12 font-light">
              The Glavaticevo valley experience is raw, untouched, and forever preserved. Contact us for private viewing of the Zadruga Kostajnica development.
            </p>
          </div>
          <div>
            <h5 className="font-display text-xs tracking-widest uppercase mb-6 text-white/80">Experience</h5>
            <ul className="text-white/40 text-sm space-y-4 font-light">
              <li>Villa Sanctuaries</li>
              <li>Valley Exploration</li>
              <li>River Shores</li>
              <li>Heritage Paths</li>
            </ul>
          </div>
          <div>
            <h5 className="font-display text-xs tracking-widest uppercase mb-6 text-white/80">Connect</h5>
            <ul className="text-white/40 text-sm space-y-4 font-light">
              <li>Kostajnica Office</li>
              <li>Konjic, BiH</li>
              <li>Instagram</li>
              <li>Inquiry Form</li>
            </ul>
          </div>
        </div>
        <div className="mt-24 px-6 md:px-12 flex flex-col md:flex-row justify-between pt-8 border-t border-white/5 text-[10px] text-white/20 uppercase tracking-[0.2em]">
          <span>© 2026 Botanica Glavaticevo • Zadruga Kostajnica</span>
          <span className="mt-4 md:mt-0 italic">Preserving the Upper Neretva Canyon</span>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-8 luxury-glass rounded-sm hover:border-emerald-500/30 transition-colors">
      <div className="mb-6">{icon}</div>
      <h4 className="text-xl font-serif mb-4">{title}</h4>
      <p className="text-white/40 text-sm font-light leading-relaxed">{description}</p>
    </div>
  );
}

function VillaFeature({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <li className="flex items-center gap-4 text-white/70">
      <span className="text-emerald-400">{icon}</span>
      <span className="text-sm font-display tracking-widest uppercase">{text}</span>
    </li>
  );
}

function LocationItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2 border-b border-white/5">
      <span className="text-[10px] font-display tracking-widest uppercase text-white/40">{label}</span>
      <span className="text-sm font-serif">{value}</span>
    </div>
  );
}
